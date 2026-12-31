<script lang="ts">
  import pointer from '../../assets/preview/pointer.svg?inline';
  import brush from '../../assets/preview/brush.svg?inline';
  import eraser from '../../assets/preview/eraser.svg?inline';
  import crop from '../../assets/preview/crop.svg?inline';
  import rectangle from '../../assets/preview/rectangle.svg?inline';
  import circle from '../../assets/preview/circle.svg?inline';
  import path from '../../assets/preview/vector-bezier.svg?inline';
  import text from '../../assets/preview/typography.svg?inline';
  import picker from '../../assets/preview/color-picker.svg?inline';
  import zoom from '../../assets/preview/zoom-in.svg?inline';
  let {
    c,
    foreground,
    background,
    selected,
    selectedForeground = foreground,
    vector = false,
  }: {
    c: (key: string) => string;
    foreground: string;
    background: string;
    selected: string;
    selectedForeground?: string;
    vector?: boolean;
  } = $props();
  const tools = [
    [pointer, 'Select'],
    [path, 'Edit paths'],
    [rectangle, 'Rectangle'],
    [circle, 'Ellipse'],
    [brush, 'Paintbrush'],
    [eraser, 'Eraser'],
    [crop, 'Crop'],
    [text, 'Text'],
    [picker, 'Color picker'],
    [zoom, 'Zoom'],
  ];
</script>

<div class="tools" class:vector aria-label="Sample drawing tools">
  {#each tools as [icon, name], index}
    <button
      class="native-inspect"
      aria-label={`Inspect ${name} tool colors`}
      data-preview-color={index === (vector ? 0 : 4) ? selectedForeground : foreground}
      data-preview-background={index === (vector ? 0 : 4) ? selected : background}
      style:color={c(index === (vector ? 0 : 4) ? selectedForeground : foreground)}
      style:background={c(index === (vector ? 0 : 4) ? selected : background)}
      title={name}><span style:mask-image={`url("${icon}")`}></span></button
    >
  {/each}
</div>

<style>
  .tools {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 2px;
    padding: 5px;
  }
  .tools.vector {
    grid-template-columns: 1fr;
    align-content: start;
  }
  button {
    min-width: 0;
    min-height: 27px;
    border: 0;
    border-radius: 2px;
    padding: 4px;
    display: grid;
    place-items: center;
  }
  span {
    width: 18px;
    height: 18px;
    background: currentColor;
    mask-size: contain;
    mask-repeat: no-repeat;
    mask-position: center;
  }
  @container (max-width:600px) {
    .tools:not(.vector) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
