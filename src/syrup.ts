// A ribbon's angular position changes with log distance. Moving the phase
// makes the folds travel towards the viewer without a texture seam.
const fragment = `
precision highp float;
uniform vec2 resolution, aim;
uniform float travel, hue;
const float tau = 6.2831853;

vec3 candy(float id) {
  float h = id * .381966 + hue;
  return .035 + .965 * pow(.5 + .5 * cos(tau*(h + vec3(0.,-.333,.333))), vec3(1.55));
}

void main() {
  vec2 p = (2. * gl_FragCoord.xy - resolution) / resolution;
  p.x *= pow(resolution.x / resolution.y, .48);
  float r = length(p);
  p -= aim * (.25 + .15 * r);
  r = max(.001, length(p));
  float a = atan(p.y, p.x);
  float d = log(r);
  float z = d - travel;
  float wave = sin(3.*a + 3.*z) + .42*sin(5.*a - 4.*z);
  float band = 14.*(a/tau - .21*d + .046*travel) + .35*wave;
  float id = mod(floor(band),14.);
  float u = fract(band);
  float edge = min(u,1.-u);
  float bulge = sqrt(max(0.,4.*u*(1.-u)));
  float light = .5 + .5*sin(2.*a + 5.*z + wave);
  vec3 base = candy(id);
  vec3 c = base * (.24 + bulge*(.65 + light*.5));
  c += candy(mod(id+1.,14.))*.36*exp(-edge*13.);
  float shine = abs(u - (.21 + .11*sin(z*4.+a*3.)));
  c += vec3(1.,.9,.98) * (.15 + .85*light) *
       (.9*exp(-shine*58.) + .36*exp(-shine*10.) + .6*exp(-abs(u-.91)*85.));
  c += .22*base*pow(light,8.);
  c *= smoothstep(.0,.024,edge)*.68+.32;
  float glow = smoothstep(.085,.85,r);
  gl_FragColor = vec4(mix(vec3(.095,.006,.16), c, pow(glow,.72)),1.);
}`;

export function createTunnel(surface: HTMLCanvasElement) {
  const gl = surface.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return;
  const program = gl.createProgram()!;
  function attach(type: number, source: string) {
    const shader = gl!.createShader(type)!;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    gl!.attachShader(program, shader);
    gl!.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    "attribute vec2 pos; void main(){ gl_Position=vec4(pos,0.,1.); }",
  );
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const pos = gl.getAttribLocation(program, "pos");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const uniform = (key: string) => gl.getUniformLocation(program, key);
  const resolution = uniform("resolution"),
    travel = uniform("travel"),
    hue = uniform("hue"),
    aim = uniform("aim");
  return (distance: number, tint: number, x: number, y: number) => {
    const scale = Math.min(1, 1600 / Math.max(innerWidth, innerHeight));
    const width = Math.round(innerWidth * scale),
      height = Math.round(innerHeight * scale);
    if (surface.width !== width || surface.height !== height) {
      surface.width = width;
      surface.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(resolution, width, height);
    gl.uniform2f(aim, x, -y);
    gl.uniform1f(travel, distance);
    gl.uniform1f(hue, tint);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
