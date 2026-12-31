<script lang="ts">
  import TuiRepairSample from './TuiRepairSample.svelte';
  import type { NativePreviewProps } from './types';
  import { tuiBackdrops } from './tui-paint';
  import TuiText from './TuiText.svelte';
  let { result, colors, original = false, repairCheck }: NativePreviewProps = $props();
  function moduleStyle(type: string, property: string) {
    const modules = result.tuiOptions?.document.modules;
    if (!Array.isArray(modules)) return '';
    const index = modules.findIndex(
      (m) => m && typeof m === 'object' && String(m.type).toLowerCase() === type.toLowerCase(),
    );
    return index < 0 ? '' : `modules.${index}.${property}`;
  }
  const rows = [
    ['OS', 'Linux'],
    ['Host', 'Workstation'],
    ['Kernel', '6.18'],
    ['Shell', 'bash'],
    ['Terminal', 'Terminal'],
    ['Memory', '4.2 GiB / 16 GiB'],
  ];
  const logo = [
    '   ┌─────┐   ',
    '   │  π  │   ',
    '   │     │   ',
    '   └─────┘   ',
    '             ',
    '             ',
  ];
</script>

<div class="native tui-preview fastfetch-preview" aria-label="Fastfetch preview">
  {#each tuiBackdrops as backdrop}<section
      class="tui-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      style:background={backdrop.background}
      style:color={backdrop.foreground}
      data-preview-background=""
    >
      <div class="tui-backdrop-label">{backdrop.name}</div>
      <div class="tui-panel">
        <div class="tui-row" style:padding-left="13ch">
          <TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['display.color', 'display.color.title']}
            text="user@workstation"
          />
        </div>
        {#each rows as [key, value], i}<div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['logo.color.1', `logo.color.${(i % 3) + 1}`]}
              text={logo[i]}
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['display.color', 'display.color.keys', moduleStyle(key, 'keyColor')]}
              text={key}
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['display.color.separator']}
              text=": "
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['display.color.output', moduleStyle(key, 'outputColor')]}
              text={value}
            />
          </div>{/each}
      </div>
      <TuiRepairSample {result} {colors} check={repairCheck} />
    </section>{/each}
</div>
