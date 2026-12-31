<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  import type { NativePreviewProps } from './types';
  import { mix, toCss } from '../../core/color';
  import { PRISM_LEVELS } from '../../core/launcher-profile';
  let {
    c,
    token,
    result,
    original,
    colors,
  }: ApplicationSurfaceProps & Pick<NativePreviewProps, 'result' | 'original' | 'colors'> =
    $props();
  const fields = $derived(Object.fromEntries(result.fields.map((f) => [f.key, f])));
  const color = (key: string) =>
    original ? fields[key].original : (colors?.[key] ?? fields[key].color);
  const faded = (key: string) =>
    toCss(mix(color(key), color('colors.fadeColor'), result.prismOptions?.fadeAmount ?? 0.5));
  const instances = [
    ['Vanilla', '1.21'],
    ['Cozy world', 'Fabric'],
    ['Sky islands', 'Modded'],
    ['Creative', '1.21'],
  ];
</script>

<section
  class="native prism"
  aria-label="Prism Launcher preview"
  style:background={c('colors.Window')}
  style:color={c('colors.WindowText')}
  data-preview-background="colors.Window"
>
  <header>Prism Launcher <span>−　□　×</span></header>
  <nav
    aria-label="Sample Prism toolbar"
    style:background={c('colors.Button')}
    style:border-color={c('colors.AlternateBase')}
  >
    {#each ['＋ Add Instance', 'Folders ▾', 'Settings', 'Help', 'Accounts ▾'] as label}<span
        >{@render token('colors.ButtonText', label, 'colors.Button')}</span
      >{/each}
  </nav>
  <div class="workspace">
    <main style:background={c('colors.Base')}>
      <div class="group" style:background={c('colors.AlternateBase')}>
        {@render token('colors.Text', '▾ Minecraft', 'colors.AlternateBase')}
      </div>
      <div class="instances">
        {#each instances as [name, version], i}<div
            class="instance"
            style:background={c(i === 0 ? 'colors.Highlight' : 'colors.Base')}
          >
            <div
              class="block"
              class:cozy={i === 1}
              class:sky={i === 2}
              class:creative={i === 3}
              aria-label={`Sample icon for the ${name} instance`}
            >
              <i></i>
            </div>
            <strong
              >{@render token(
                i === 0 ? 'colors.HighlightedText' : 'colors.Text',
                name,
                i === 0 ? 'colors.Highlight' : 'colors.Base',
              )}</strong
            ><small
              >{@render token(
                i === 0 ? 'colors.HighlightedText' : 'colors.Text',
                version,
                i === 0 ? 'colors.Highlight' : 'colors.Base',
              )}</small
            >
          </div>{/each}
      </div>
      <div class="group ungrouped" style:background={c('colors.AlternateBase')}>
        {@render token('colors.Text', '▸ Archived', 'colors.AlternateBase')}
      </div>
    </main>
    <aside>
      <h3>{@render token('colors.WindowText', 'Vanilla', 'colors.Window')}</h3>
      <p>{@render token('colors.WindowText', 'Minecraft 1.21', 'colors.Window')}</p>
      {#each ['▶ Launch', 'Edit', 'Folder', 'Export', 'Copy', 'Delete'] as label}<div
          class="side-button"
          style:background={c('colors.Button')}
        >
          {@render token('colors.ButtonText', label, 'colors.Button')}
        </div>{/each}
      <div
        class="side-button disabled"
        style:color={faded('colors.ButtonText')}
        style:background={faded('colors.Button')}
        title="Disabled colors derived from fadeAmount and fadeColor"
      >
        Kill
      </div>
      <small>{@render token('colors.Link', 'View instance details', 'colors.Window')}</small>
    </aside>
  </div>
  <div class="log" style:background={c('colors.Base')}>
    <div class="log-heading" style:background={c('colors.Button')}>
      {@render token('colors.ButtonText', 'Console', 'colors.Button')}<span
        >{@render token('colors.ButtonText', 'Copy　Clear', 'colors.Button')}</span
      >
    </div>
    {#each PRISM_LEVELS as level, i}<div
        class="log-line"
        style:background={c(
          fields[`logColors.${level}Highlight`] ? `logColors.${level}Highlight` : 'colors.Base',
        )}
      >
        <span
          >{@render token(
            fields[`logColors.${level}`] ? `logColors.${level}` : 'colors.Text',
            `[12:0${i}:00] [${level}] ${['Preparing game files', 'Using the selected Java runtime', 'Libraries verified', 'Optional component is unavailable', 'Example error message', 'Example fatal message'][i]}`,
            fields[`logColors.${level}Highlight`] ? `logColors.${level}Highlight` : 'colors.Base',
          )}</span
        >
      </div>{/each}
  </div>
  <footer>
    {@render token('colors.WindowText', '4 instances', 'colors.Window')}<span
      >{@render token('colors.WindowText', 'Java ready · Offline preview', 'colors.Window')}</span
    >
  </footer>
</section>

<style>
  .prism {
    font:
      11px/1.4 system-ui,
      sans-serif;
    border: 1px solid #80808088;
    border-radius: 6px;
    overflow: hidden;
  }
  header {
    display: flex;
    justify-content: space-between;
    padding: 8px 12px;
    text-align: center;
    font-size: 11px;
  }
  nav {
    display: flex;
    align-items: center;
    gap: 22px;
    padding: 12px;
    border-block: 1px solid;
    flex-wrap: wrap;
  }
  nav span:last-child {
    margin-left: auto;
  }
  .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 155px;
    min-height: 300px;
  }
  .prism main {
    margin: 0;
    max-width: none;
    min-width: 0;
    padding: 10px;
  }
  .group {
    padding: 5px 8px;
    font-weight: 600;
  }
  .instances {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    padding: 16px 0;
  }
  .instance {
    text-align: center;
    padding: 10px 4px;
    border-radius: 3px;
    min-width: 0;
  }
  strong,
  small {
    display: block;
    font-size: 11px;
    font-weight: 400;
  }
  small {
    font-size: 10px;
    margin-top: 4px;
  }
  .block {
    width: 52px;
    height: 52px;
    margin: 2px auto 12px;
    background: repeating-linear-gradient(90deg, #76604a 0 13px, #8c7153 13px 26px);
    box-shadow: inset -8px -8px #0002;
    position: relative;
  }
  .block i {
    display: block;
    background: repeating-linear-gradient(90deg, #74a24b 0 13px, #5e893b 13px 26px);
    height: 18px;
  }
  .block.cozy {
    background: #705074;
  }
  .block.cozy i {
    background: #b7a0bc;
  }
  .block.sky {
    background: #7aadc1;
  }
  .block.sky i {
    background: #d5e7e8;
  }
  .block.creative {
    background: #bc8561;
  }
  .block.creative i {
    background: #e5b889;
  }
  .ungrouped {
    margin-top: 10px;
  }
  aside {
    padding: 12px;
  }
  h3 {
    font-size: 14px;
    margin: 0 0 4px;
  }
  aside p {
    margin: 0 0 16px;
  }
  .side-button {
    padding: 6px 10px;
    margin: 5px 0;
    border: 1px solid #80808055;
    border-radius: 3px;
  }
  .disabled {
    cursor: default;
  }
  .log {
    border-top: 1px solid #80808066;
    padding-bottom: 10px;
  }
  .log-heading {
    padding: 6px 10px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
  }
  .log-line {
    font:
      10px/1.6 ui-monospace,
      monospace;
    padding: 0 12px;
    overflow-wrap: anywhere;
  }
  footer {
    padding: 8px 10px;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 10px;
  }
  @container (max-width:650px) {
    .instances {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .workspace {
      grid-template-columns: minmax(0, 1fr) 125px;
    }
    nav {
      gap: 12px;
    }
  }
  @container (max-width:400px) {
    .workspace {
      grid-template-columns: 1fr;
    }
    aside {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
    }
    aside h3,
    aside p,
    aside small {
      grid-column: 1/-1;
    }
    aside p {
      margin: 0;
    }
    .side-button {
      margin: 0;
      padding: 5px;
    }
    footer {
      flex-wrap: wrap;
    }
    nav span:last-child {
      margin-left: 0;
    }
    .log-line {
      font-size: 9px;
    }
  }
</style>
