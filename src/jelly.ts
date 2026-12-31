// One connected strip of textured triangles. Adjacent points share their
// displacement, so the joins in the lettering stretch with the surface.
const segments = 80;
function createSurface(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { antialias: true });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [
      gl.VERTEX_SHADER,
      `
      attribute vec2 uv;
      attribute vec3 bend;
      varying vec2 st;
      varying float light;
      void main() {
        st = uv;
        vec2 p = uv - .5;
        p.x += bend.x;
        p.y = p.y * (1. - bend.z) + bend.y;
        light = bend.z * (.45 - uv.y) - bend.y * .24;
        gl_Position = vec4(p * vec2(2./1.16, -2./1.5),0.,1.);
      }`,
    ],
    [
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      varying vec2 st;
      varying float light;
      uniform sampler2D logo;
      void main() {
        vec4 c = texture2D(logo,st);
        gl_FragColor = vec4(c.rgb + light*c.a, c.a);
      }`,
    ],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const vertices = new Float32Array((segments + 1) * 10);
  for (let i = 0; i <= segments; i++) {
    vertices[i * 10] = vertices[i * 10 + 5] = i / segments;
    vertices[i * 10 + 6] = 1;
  }
  for (const [name, size, start] of [
    ["uv", 2, 0],
    ["bend", 3, 8],
  ] as const) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 20, start);
  }
  return (points: Float32Array) => {
    for (let i = 0; i <= segments; i++) {
      for (let k = 0; k < 3; k++)
        vertices[i * 10 + k + 2] = vertices[i * 10 + k + 7] = points[i * 3 + k];
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, (segments + 1) * 2);
  };
}

export function setupJelly(button: HTMLButtonElement) {
  const image = button.querySelector("img")!;
  const canvas = button.querySelector("canvas")!;
  let render: ReturnType<typeof createSurface>;
  let stopped = true,
    frame = 0,
    last = 0,
    hovering = false,
    x = 0.5,
    y = 0;
  const positions = new Float32Array((segments + 1) * 3);
  const velocity = new Float32Array(positions.length);
  function resize() {
    const ratio = Math.min(2, devicePixelRatio);
    canvas.width = Math.ceil(button.clientWidth * 1.16 * ratio);
    canvas.height = Math.ceil(button.clientHeight * 1.5 * ratio);
    if (button.classList.contains("elastic")) render?.(positions);
  }
  new ResizeObserver(resize).observe(button);
  function tick(now: number) {
    const elapsed = Math.max(0, Math.min(48, now - last));
    last = now;
    // Integrate in small steps so a slow frame can't destabilize the springs.
    const steps = Math.max(1, Math.ceil(elapsed / 5));
    const dt = elapsed / steps / 1000;
    let speed = 0;
    for (let step = 0; step < steps; step++) {
      for (let i = 0; i <= segments; i++) {
        const d = i / segments - x;
        const pressure = hovering ? Math.exp(-d * d * 52) : 0;
        for (let k = 0; k < 3; k++) {
          const j = i * 3 + k;
          const value = positions[j];
          const tension =
            (positions[j - 3] ?? value) +
            (positions[j + 3] ?? value) -
            2 * value;
          const target =
            pressure * (k === 0 ? d * 0.34 : k === 1 ? y * 0.26 - 0.06 : 0.24);
          velocity[j] +=
            dt * (340 * (target - value) + 7700 * tension - 10 * velocity[j]);
        }
      }
      for (let j = 0; j < positions.length; j++) {
        positions[j] += dt * velocity[j];
        speed = Math.max(speed, Math.abs(velocity[j]));
      }
    }
    if (stopped || (!hovering && speed < 0.002)) {
      reset();
      return;
    }
    render?.(positions);
    button.classList.add("elastic");
    // A stationary pointer holds the dent without spending another frame.
    frame = speed < 0.002 && elapsed > 0 ? 0 : requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    hovering = false;
    positions.fill(0);
    velocity.fill(0);
    button.classList.remove("elastic");
  }
  function wake() {
    if (!frame && render) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function point(e: MouseEvent) {
    const bounds = button.getBoundingClientRect();
    x = (e.clientX - bounds.left) / bounds.width;
    y = (e.clientY - bounds.top) / bounds.height - 0.5;
  }
  button.onpointermove = (e) => {
    if (stopped || e.pointerType === "touch") return;
    point(e);
    hovering = true;
    wake();
  };
  button.onpointerleave = () => {
    hovering = false;
    if (!stopped) wake();
  };
  function simpleWobble() {
    button.animate(
      [
        { scale: "1" },
        { scale: "1.07 .78" },
        { scale: ".94 1.16" },
        { scale: "1" },
      ],
      { duration: 550, id: "bounce" },
    );
  }
  button.onpointerenter = () => {
    if (!stopped && !render) simpleWobble();
  };
  button.onclick = (e) => {
    if (stopped) return;
    if (!render) return simpleWobble();
    if (e.detail) point(e);
    else x = 0.5;
    for (let i = 0; i <= segments; i++) {
      const impulse = Math.exp(-85 * (i / segments - x) ** 2);
      velocity[i * 3 + 1] = 3.9 * impulse;
      velocity[i * 3 + 2] = 5.2 * impulse;
    }
    wake();
  };
  canvas.addEventListener("webglcontextlost", () => {
    reset();
    render = undefined;
  });
  image
    .decode()
    .then(() => {
      resize();
      render = createSurface(canvas, image);
    })
    .catch(reset);
  return (pause: boolean) => {
    stopped = pause;
    if (pause) reset();
  };
}
