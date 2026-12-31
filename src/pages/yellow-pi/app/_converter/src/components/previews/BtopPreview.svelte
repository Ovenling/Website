<script lang="ts">
  import { btopGradientColor } from '../../adapters/btop';
  import { toCss } from '../../core/color';
  import type { BtopGradient } from '../../core/btop-profile';
  import type { NativePreviewProps } from './types';

  let { result, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(
    Object.fromEntries(
      result.fields.map((field) => [
        field.key,
        original ? field.original : (colors?.[field.key] ?? field.color),
      ]),
    ),
  );
  const c = (key: string) => toCss(palette[key]);
  const gradient = (family: BtopGradient, percent: number) =>
    toCss(btopGradientColor(palette, family, percent));
  const cpu = [
    16, 23, 28, 18, 20, 37, 51, 28, 30, 18, 16, 24, 32, 45, 55, 42, 31, 28, 33, 46, 58, 72, 81, 63,
    42, 31, 38, 45, 33, 23, 32, 49, 58, 36, 27, 32, 42, 61, 78, 55, 42, 36, 24, 28, 44, 63, 42, 37,
  ];
  const network = [
    12, 8, 16, 28, 31, 21, 11, 18, 30, 49, 40, 29, 18, 14, 21, 39, 70, 52, 26, 13, 24, 34, 27, 18,
  ];
  const processes = [
    {
      pid: 412,
      name: 'btop',
      user: 'user',
      threads: 4,
      memory: '18.6M',
      cpu: 2.4,
      state: 'selected',
    },
    {
      pid: 781,
      name: 'editor',
      user: 'user',
      threads: 12,
      memory: '486M',
      cpu: 1.8,
      state: 'followed',
    },
    { pid: 226, name: 'compositor', user: 'user', threads: 8, memory: '152M', cpu: 1.3, state: '' },
    { pid: 538, name: 'terminal', user: 'user', threads: 6, memory: '64.2M', cpu: 0.8, state: '' },
    { pid: 602, name: 'shell', user: 'user', threads: 1, memory: '9.8M', cpu: 0.2, state: '' },
    { pid: 101, name: 'systemd', user: 'root', threads: 1, memory: '12.4M', cpu: 0.1, state: '' },
    {
      pid: 327,
      name: 'dbus-broker',
      user: 'user',
      threads: 1,
      memory: '5.1M',
      cpu: 0.0,
      state: '',
    },
  ];
  const memory = [
    { name: 'Used', family: 'used', amount: '5.4G', percent: 34 },
    { name: 'Available', family: 'available', amount: '10.6G', percent: 66 },
    { name: 'Cached', family: 'cached', amount: '2.8G', percent: 18 },
    { name: 'Free', family: 'free', amount: '7.8G', percent: 49 },
  ] as const;
</script>

{#snippet graph(values: number[], family: BtopGradient)}
  <div class="terminal-graph" aria-hidden="true">
    {#each values as value}<span style:color={gradient(family, value)} style:height={`${value}%`}
        >⣿<br />⣿<br />⣿<br />⣿<br />⣿<br />⣿<br />⣿</span
      >{/each}
  </div>
{/snippet}

{#snippet meter(family: BtopGradient, percent: number)}
  <span class="terminal-meter" aria-hidden="true">
    {#each Array.from({ length: 20 }, (_, i) => (i + 1) * 5) as step}
      <span
        data-preview-color={step <= percent ? `${family}_end` : 'meter_bg'}
        style:color={step <= percent ? gradient(family, step) : c('meter_bg')}>▰</span
      >
    {/each}
  </span>
{/snippet}

<div
  data-preview-background="main_bg"
  class="native btop-preview"
  style:background={c('main_bg')}
  style:color={c('main_fg')}
  style:--btop-surface={c('main_bg')}
  style:--btop-title={c('title')}
  style:--btop-muted={c('inactive_fg')}
>
  <div class="terminal-topbar">
    <button
      class="native-inspect terminal-brand"
      data-preview-color="main_fg"
      aria-label="Inspect btop title">btop++</button
    >
    <button class="native-inspect" style:color={c('hi_fg')} data-preview-color="hi_fg"
      >esc <span data-preview-color="main_fg" style:color={c('main_fg')}>menu</span></button
    >
    <span
      data-preview-color="title"
      role="button"
      tabindex="0"
      class="terminal-clock"
      style:color={c('title')}>12:34:56</span
    >
  </div>
  <section class="terminal-box cpu-box" style:border-color={c('cpu_box')} aria-label="CPU preview">
    <div class="terminal-box-title">
      <button
        class="native-inspect box-index"
        style:color={c('hi_fg')}
        aria-label="Inspect CPU box number"
        data-preview-color="hi_fg">1</button
      >
      <button class="native-inspect" data-preview-color="title">cpu</button>
    </div>
    <span
      data-preview-color="graph_text"
      role="button"
      tabindex="0"
      class="box-corner"
      style:color={c('graph_text')}>3.60 GHz</span
    >
    <button
      class="native-inspect cpu-history"
      aria-label="Inspect CPU graph colors"
      data-preview-color="cpu_end">{@render graph(cpu, 'cpu')}</button
    >
    <div class="cpu-summary" style:border-color={c('div_line')}>
      <div>
        <strong>CPU</strong><button
          class="native-inspect"
          style:color={gradient('cpu', 37)}
          data-preview-color="cpu_mid">37%</button
        >
      </div>
      <div class="cpu-cores">
        {#each [42, 31, 56, 19] as usage, index}<span
            ><small
              data-preview-color="inactive_fg"
              role="button"
              tabindex="0"
              style:color={c('inactive_fg')}>C{index}</small
            >
            <span
              role="button"
              tabindex="0"
              data-preview-color="cpu_mid"
              style:color={gradient('cpu', usage)}>{usage}%</span
            ></span
          >{/each}
      </div>
      <button
        class="native-inspect temperature"
        style:color={gradient('temp', 48)}
        data-preview-color="temp_end"
        >48°C <span data-preview-color="inactive_fg" style:color={c('inactive_fg')}
          >temperature</span
        ></button
      >
    </div>
    <span
      data-preview-color="graph_text"
      role="button"
      tabindex="0"
      class="graph-caption"
      style:color={c('graph_text')}>up 02:46:18</span
    >
  </section>
  <div class="terminal-panels">
    <div class="terminal-left">
      <section
        class="terminal-box memory-box"
        style:border-color={c('mem_box')}
        aria-label="Memory preview"
      >
        <div class="terminal-box-title">
          <button
            class="native-inspect box-index"
            style:color={c('hi_fg')}
            aria-label="Inspect memory box number"
            data-preview-color="hi_fg">2</button
          ><button class="native-inspect" data-preview-color="title">mem</button>
        </div>
        <div class="memory-total"><strong>Memory</strong><span>16.0 GiB</span></div>
        {#each memory as item}
          <button
            class="native-inspect memory-row"
            aria-label={`Inspect ${item.name.toLowerCase()} memory colors`}
            data-preview-color="main_fg"
          >
            <span>{item.name}</span><span
              data-preview-color={`${item.family}_end`}
              style:color={gradient(item.family, item.percent)}>{item.amount}</span
            >
            {@render meter(item.family, item.percent)}<small
              data-preview-color="inactive_fg"
              style:color={c('inactive_fg')}>{item.percent}%</small
            >
          </button>
        {/each}
        <div class="disk-line" style:border-color={c('div_line')}>
          <span>/</span><span
            data-preview-color="inactive_fg"
            role="button"
            tabindex="0"
            style:color={c('inactive_fg')}>128G / 512G</span
          >
        </div>
        {@render meter('used', 25)}
      </section>
      <section
        class="terminal-box network-box"
        style:border-color={c('net_box')}
        aria-label="Network preview"
      >
        <div class="terminal-box-title">
          <button
            class="native-inspect box-index"
            style:color={c('hi_fg')}
            aria-label="Inspect network box number"
            data-preview-color="hi_fg">3</button
          ><button class="native-inspect" data-preview-color="title">net</button>
        </div>
        <span
          data-preview-color="graph_text"
          role="button"
          tabindex="0"
          class="box-corner"
          style:color={c('graph_text')}>eth0</span
        >
        <button
          class="native-inspect network-history"
          aria-label="Inspect download graph colors"
          data-preview-color="download_end">{@render graph(network, 'download')}</button
        >
        <div class="network-rates">
          <button
            class="native-inspect"
            style:color={gradient('download', 80)}
            data-preview-color="download_end">▼ 2.4 MiB/s</button
          ><button
            class="native-inspect"
            style:color={gradient('upload', 80)}
            data-preview-color="upload_end">▲ 128 KiB/s</button
          >
        </div>
      </section>
    </div>
    <section
      class="terminal-box process-box"
      style:border-color={c('proc_box')}
      aria-label="Processes preview"
    >
      <div class="terminal-box-title">
        <button
          class="native-inspect box-index"
          style:color={c('hi_fg')}
          aria-label="Inspect processes box number"
          data-preview-color="hi_fg">4</button
        ><button class="native-inspect" data-preview-color="title">proc</button>
      </div>
      <span
        data-preview-color="inactive_fg"
        role="button"
        tabindex="0"
        class="box-corner"
        style:color={c('inactive_fg')}>cpu lazy</span
      >
      <div class="process-heading" style:color={c('title')}>
        <span>Pid:</span><span>Program:</span><span class="process-user">User:</span><span
          class="process-threads">Thr:</span
        ><span>Mem:</span><span>Cpu%:</span>
      </div>
      {#each processes as process}
        <button
          data-preview-background={process.state === 'selected'
            ? 'selected_bg'
            : process.state === 'followed'
              ? 'followed_bg'
              : undefined}
          class="native-inspect process-row"
          class:process-selected={process.state === 'selected'}
          class:process-followed={process.state === 'followed'}
          style:background={process.state === 'selected'
            ? c('selected_bg')
            : process.state === 'followed'
              ? c('followed_bg')
              : 'transparent'}
          style:color={process.state === 'selected'
            ? c('selected_fg')
            : process.state === 'followed'
              ? c('followed_fg')
              : c('main_fg')}
          aria-label={`Inspect ${process.state === 'selected' ? 'selected process' : process.state === 'followed' ? 'followed process' : 'process text'}: ${process.name}`}
          data-preview-color={process.state === 'selected'
            ? 'selected_fg'
            : process.state === 'followed'
              ? 'followed_fg'
              : 'main_fg'}
        >
          <span>{process.pid}</span><span class="process-name">{process.name}</span><span
            class="process-user">{process.user}</span
          ><span class="process-threads">{process.threads}</span><span>{process.memory}</span><span
            data-preview-color={process.state ? undefined : 'process_end'}
            style:color={process.state ? 'inherit' : gradient('process', process.cpu * 25)}
            >{process.cpu.toFixed(1)}</span
          >
        </button>
      {/each}
      <div class="process-detail" style:border-color={c('div_line')}>
        <button class="native-inspect" style:color={c('proc_misc')} data-preview-color="proc_misc"
          >btop ⡀⣀⣠⣤⡀⣀⣠⣦⣄⡀</button
        ><span
          data-preview-color="inactive_fg"
          role="button"
          tabindex="0"
          style:color={c('inactive_fg')}>4 threads</span
        >
      </div>
      <div class="process-foot" style:color={c('inactive_fg')}>
        <span>7 / 142 processes</span><span>↑↓ select</span>
      </div>
    </section>
  </div>
</div>

<style>
  .btop-preview {
    font-family: ui-monospace, 'DejaVu Sans Mono', monospace;
    font-size: 11px;
    line-height: 1.35;
    padding: 10px;
    border: 0;
    border-radius: 5px;
    container-type: inline-size;
  }
  .terminal-topbar {
    display: flex;
    align-items: center;
    gap: 18px;
    min-height: 28px;
    padding: 0 4px 8px;
  }
  .terminal-brand {
    font-weight: 700;
    letter-spacing: -0.8px;
    font-size: 16px;
  }
  .terminal-clock {
    margin-left: auto;
  }
  .btop-preview button {
    min-height: 0;
    padding: 0;
    border-radius: 0;
    line-height: inherit;
  }
  .terminal-box {
    position: relative;
    min-width: 0;
    border: 1px solid;
    border-radius: 9px;
    padding: 17px 9px 9px;
  }
  .terminal-box-title {
    position: absolute;
    top: -9px;
    left: 10px;
    display: flex;
    gap: 4px;
    padding: 0 5px;
    color: var(--btop-title);
    background: var(--btop-surface);
    font-weight: 700;
  }
  .box-index {
    font-weight: 400;
  }
  .box-corner {
    position: absolute;
    top: -8px;
    right: 12px;
    padding: 0 4px;
    background: var(--btop-surface);
    font-size: 10px;
  }
  .cpu-box {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 142px;
    gap: 10px;
    height: 160px;
    margin: 6px 0 16px;
    padding-bottom: 20px;
  }
  .cpu-history,
  .network-history {
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .terminal-graph {
    display: flex;
    align-items: flex-end;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
    gap: 0;
  }
  .terminal-graph > span {
    flex: 1;
    overflow: hidden;
    font-size: 12px;
    line-height: 9px;
    overflow-wrap: anywhere;
  }
  .cpu-summary {
    border-left: 1px solid;
    padding-left: 10px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
  }
  .cpu-summary > div:first-child {
    display: flex;
    justify-content: space-between;
  }
  .cpu-cores {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .cpu-cores small {
    font-size: 10px;
  }
  .temperature {
    white-space: nowrap;
    font-size: 11px;
  }
  .temperature span {
    font-size: 8px;
  }
  .graph-caption {
    position: absolute;
    bottom: 3px;
    left: 12px;
    font-size: 10px;
  }
  .terminal-panels {
    display: grid;
    grid-template-columns: minmax(0, 36fr) minmax(0, 64fr);
    gap: 10px;
  }
  .terminal-left {
    display: grid;
    grid-template-rows: auto 130px;
    gap: 16px;
  }
  .memory-total,
  .disk-line {
    display: flex;
    justify-content: space-between;
    gap: 5px;
  }
  .memory-total {
    margin-bottom: 7px;
  }
  .memory-row {
    display: grid;
    grid-template-columns: 1fr auto;
    width: 100%;
    margin: 6px 0;
  }
  .memory-row small {
    text-align: right;
    font-size: 9px;
  }
  .terminal-meter {
    display: flex;
    overflow: hidden;
    line-height: 11px;
    letter-spacing: -1px;
  }
  .terminal-meter > span {
    flex: 1;
  }
  .disk-line {
    border-top: 1px solid;
    padding-top: 6px;
    margin: 8px 0 4px;
  }
  .network-box {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 5px;
  }
  .network-rates {
    display: flex;
    justify-content: space-between;
    font-size: 9px;
    gap: 3px;
  }
  .process-box {
    display: flex;
    flex-direction: column;
  }
  .process-heading,
  .process-row {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr) 34px 25px 46px 40px;
    gap: 6px;
    align-items: center;
  }
  .process-heading {
    margin-bottom: 5px;
    font-size: 10px;
  }
  .btop-preview .process-row {
    width: 100%;
    min-height: 28px;
    padding: 3px;
    font-size: 10px;
  }
  .process-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .process-heading > span:nth-last-child(-n + 3),
  .process-row > span:nth-last-child(-n + 3) {
    text-align: right;
  }
  .process-detail {
    display: flex;
    justify-content: space-between;
    gap: 6px;
    align-items: center;
    border-top: 1px solid;
    margin-top: 14px;
    padding-top: 10px;
    font-size: 10px;
  }
  .process-detail > span {
    font-size: 9px;
  }
  .process-foot {
    display: flex;
    justify-content: space-between;
    gap: 5px;
    margin-top: auto;
    padding-top: 16px;
    font-size: 9px;
  }
  @container (max-width: 620px) {
    .process-user,
    .process-threads {
      display: none;
    }
    .process-heading,
    .process-row {
      grid-template-columns: 28px minmax(0, 1fr) 39px 33px;
      gap: 3px;
    }
    .terminal-panels {
      grid-template-columns: minmax(0, 40fr) minmax(0, 60fr);
    }
    .process-detail > span,
    .process-foot > span:last-child {
      display: none;
    }
    .memory-total,
    .memory-row,
    .disk-line {
      font-size: 9px;
    }
    .network-rates {
      flex-direction: column;
    }
  }
  @container (max-width: 400px) {
    .terminal-panels {
      grid-template-columns: minmax(0, 1fr);
    }
    .terminal-left {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: auto;
      gap: 8px;
      margin-bottom: 6px;
    }
    .cpu-box {
      grid-template-columns: minmax(0, 1fr) 92px;
      height: 140px;
    }
    .cpu-summary {
      padding-left: 6px;
      gap: 5px;
    }
    .cpu-cores {
      gap: 5px 3px;
      font-size: 9px;
    }
    .temperature span {
      display: none;
    }
    .terminal-topbar {
      gap: 10px;
      font-size: 9px;
    }
    .terminal-brand {
      font-size: 14px;
    }
    .terminal-box {
      padding-left: 6px;
      padding-right: 6px;
    }
    .process-row {
      min-height: 24px;
    }
    .process-foot {
      padding-top: 12px;
    }
    .terminal-graph > span {
      font-size: 10px;
    }
    .network-rates {
      font-size: 8px;
    }
  }
</style>
