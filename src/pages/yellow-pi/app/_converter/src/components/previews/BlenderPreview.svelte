<script lang="ts">
  import { toCss, rgba } from '../../core/color';
  import { blenderLabel } from '../../core/blender-profile';
  import type { NativePreviewProps } from './types';

  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(
    Object.fromEntries(
      result.fields.map((field) => [
        field.key,
        original ? field.original : (colors?.[field.key] ?? field.color),
      ]),
    ),
  );
  const css = (key: string) => toCss(palette[key]);
  const surface = (foreground: string, background: string) =>
    `color:${css(foreground)};background:${css(background)}`;
  const viewport = 'view_3d.space.gradients.high_gradient';
  const gradient = $derived(
    result.blenderOptions?.settings['view_3d.space.gradients.background_type'],
  );
  const viewportFill = $derived(
    gradient === 'LINEAR'
      ? `linear-gradient(${css(viewport)},${css('view_3d.space.gradients.gradient')})`
      : gradient === 'RADIAL'
        ? `radial-gradient(ellipse at center,${css(viewport)},${css('view_3d.space.gradients.gradient')})`
        : css(viewport),
  );
  const widget = (name: string, selected = false) => {
    const prefix = `user_interface.wcol_${name}`;
    const foreground = `${prefix}.${selected ? 'text_sel' : 'text'}`;
    const background = `${prefix}.${selected ? 'inner_sel' : 'inner'}`;
    let fill = css(background);
    if (result.blenderOptions?.settings[`${prefix}.show_shaded`]) {
      const c = palette[background];
      const shade = (key: string) => {
        const amount = Number(result.blenderOptions?.settings[`${prefix}.${key}`] ?? 0) / 255;
        const shift = (n: number) => Math.max(0, Math.min(1, n + amount));
        return toCss(rgba(shift(c.r), shift(c.g), shift(c.b), c.a));
      };
      fill = `linear-gradient(${shade('shadetop')},${shade('shadedown')})`;
    }
    return `${surface(foreground, background)};background:${fill};border-color:${css(`${prefix}.${selected ? 'outline_sel' : 'outline'}`)}`;
  };
</script>

<div class="native blender-preview" style:background={css('user_interface.editor_border')}>
  <div
    class="blender-topbar"
    style={surface('topbar.space.header_text', 'topbar.space.header')}
    data-preview-background="topbar.space.header"
  >
    <span aria-hidden="true" class="blender-app-mark">◈</span>
    {#each ['File', 'Edit', 'Render', 'Window', 'Help'] as menu}
      <button class="native-inspect" data-preview-color="topbar.space.header_text">{menu}</button>
    {/each}
    <span class="blender-scene-name">Scene</span>
  </div>
  <div
    class="blender-workspaces"
    style={surface('user_interface.wcol_tab.text', 'user_interface.wcol_tab.inner')}
    data-preview-background="user_interface.wcol_tab.inner"
  >
    {#each ['Layout', 'Modeling', 'Sculpting', 'UV Editing', 'Shading', 'Animation'] as workspace, index}
      <button
        class="native-inspect"
        class:blender-workspace-active={index === 0}
        style={widget('tab', index === 0)}
        data-preview-color={`user_interface.wcol_tab.${index === 0 ? 'text_sel' : 'text'}`}
        data-preview-background={`user_interface.wcol_tab.${index === 0 ? 'inner_sel' : 'inner'}`}
        >{workspace}</button
      >
    {/each}
  </div>
  <div class="blender-layout">
    <div class="blender-left">
      <div
        class="blender-viewport"
        style:background={viewportFill}
        data-preview-background={viewport}
      >
        <div
          class="blender-editor-header"
          style={surface('view_3d.space.header_text', 'view_3d.space.header')}
          data-preview-background="view_3d.space.header"
        >
          {#each ['◈', 'Object Mode', 'View', 'Select', 'Add', 'Object'] as item}
            <button class="native-inspect" data-preview-color="view_3d.space.header_text"
              >{item}</button
            >
          {/each}
          <span aria-hidden="true" class="blender-shading">◌ ◉</span>
        </div>
        <div class="blender-viewport-canvas">
          <button
            class="native-inspect blender-surface"
            data-preview-color={viewport}
            aria-label="Inspect Blender viewport background"
          ></button>
          <svg
            class="blender-grid"
            viewBox="0 0 500 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g stroke={css('view_3d.grid')} stroke-width="1" fill="none">
              {#each [-250, -150, -50, 50, 150, 250, 350, 450, 550, 650, 750] as x}
                <path d={`M ${x} 300 L 250 72`} />
              {/each}
              {#each [98, 117, 143, 178, 223, 280] as y}
                <path d={`M 0 ${y} H 500`} />
              {/each}
            </g>
            <path d="M 0 205 L 500 128" stroke={css('user_interface.axis_x')} stroke-width="1" />
            <path d="M 88 300 L 370 72" stroke={css('user_interface.axis_y')} stroke-width="1" />
          </svg>
          <button
            class="native-inspect blender-view-label"
            style:color={css('view_3d.space.text')}
            data-preview-color="view_3d.space.text"
            >User Perspective<br /><span>Collection | Cube</span></button
          >
          <div class="blender-toolbar">
            {#each ['⌖', '↔', '⟳', '⤢'] as tool, i}
              <button
                class="native-inspect"
                style={widget('toolbar_item', i === 0)}
                data-preview-color={`user_interface.wcol_toolbar_item.${i === 0 ? 'text_sel' : 'text'}`}
                data-preview-background={`user_interface.wcol_toolbar_item.${i === 0 ? 'inner_sel' : 'inner'}`}
                aria-label={`Inspect Blender ${i === 0 ? 'selected ' : ''}tool`}>{tool}</button
              >
            {/each}
          </div>
          <button
            class="native-inspect blender-cube"
            aria-label="Inspect Blender active object outline"
            data-preview-color="view_3d.object_active"
          >
            <svg
              viewBox="0 0 170 170"
              aria-hidden="true"
              stroke={css('view_3d.object_active')}
              stroke-width="2"
              stroke-linejoin="round"
            >
              <path d="M 30 50 L 99 26 L 146 60 L 80 89 Z" fill="#979797" />
              <path d="M 30 50 L 80 89 L 80 150 L 30 112 Z" fill="#727272" />
              <path d="M 80 89 L 146 60 L 146 123 L 80 150 Z" fill="#535353" />
              <circle cx="86" cy="92" r="3" fill={css('view_3d.object_active')} stroke="none" />
            </svg>
          </button>
          <div class="blender-axes">
            {#each ['z', 'y', 'x'] as axis}
              <button
                class="native-inspect"
                style:color={css(`user_interface.axis_${axis}`)}
                data-preview-color={`user_interface.axis_${axis}`}
                aria-label={`Inspect Blender ${axis.toUpperCase()} axis`}
                >{axis.toUpperCase()}</button
              >
            {/each}
          </div>
        </div>
      </div>
      <div
        class="blender-timeline"
        style={surface('dopesheet_editor.space.text', 'dopesheet_editor.space.back')}
        data-preview-background="dopesheet_editor.space.back"
      >
        <div
          class="blender-editor-header"
          style={surface('dopesheet_editor.space.header_text', 'dopesheet_editor.space.header')}
          data-preview-background="dopesheet_editor.space.header"
        >
          <button class="native-inspect" data-preview-color="dopesheet_editor.space.header_text"
            >◷</button
          >
          <button class="native-inspect" data-preview-color="dopesheet_editor.space.header_text"
            >Playback</button
          >
          <button class="native-inspect" data-preview-color="dopesheet_editor.space.header_text"
            >Keying</button
          >
          <button
            class="native-inspect blender-playback"
            data-preview-color="dopesheet_editor.space.header_text"
            aria-label="Inspect Blender playback controls"
          >
            <svg
              viewBox="0 0 80 16"
              width="70"
              height="14"
              aria-hidden="true"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path d="M4 3v10M15 3L6 8l9 5ZM34 3l-9 5 9 5ZM46 3l9 5-9 5ZM65 3l9 5-9 5ZM76 3v10" />
            </svg></button
          >
        </div>
        <div
          class="blender-time-ruler"
          style={surface('regions.scrubbing.text', 'regions.scrubbing.back')}
          data-preview-background="regions.scrubbing.back"
        >
          {#each [0, 20, 40, 60, 80, 100, 120] as frame}
            <button class="native-inspect" data-preview-color="regions.scrubbing.text"
              >{frame}</button
            >
          {/each}
        </div>
        <div
          class="blender-frames"
          style:background-image={`repeating-linear-gradient(to right, transparent 0, transparent calc(16.66% - 1px), ${css('dopesheet_editor.grid')} calc(16.66% - 1px), ${css('dopesheet_editor.grid')} 16.66%)`}
        >
          <button
            class="native-inspect blender-surface"
            aria-label="Inspect Blender timeline background"
            data-preview-color="dopesheet_editor.space.back"
          ></button>
          <button
            class="native-inspect blender-playhead"
            style:color={css('common.anim.playhead')}
            data-preview-color="common.anim.playhead"
            aria-label="Inspect Blender playhead"><span>1</span></button
          >
          {#each [24, 48, 72] as frame}
            <button
              class="native-inspect blender-keyframe"
              style:left={`${frame}%`}
              style:color={css('common.anim.keyframe_selected')}
              data-preview-color="common.anim.keyframe_selected"
              aria-label="Inspect Blender selected keyframe">◆</button
            >
          {/each}
        </div>
      </div>
    </div>
    <div class="blender-right">
      <div
        class="blender-outliner"
        style={surface('outliner.space.text', 'outliner.space.back')}
        data-preview-background="outliner.space.back"
      >
        <div
          class="blender-editor-header"
          style={surface('outliner.space.header_text', 'outliner.space.header')}
          data-preview-background="outliner.space.header"
        >
          <button class="native-inspect" data-preview-color="outliner.space.header_text">☷</button>
          <button
            class="native-inspect blender-search"
            style={widget('text')}
            data-preview-color="user_interface.wcol_text.text"
            data-preview-background="user_interface.wcol_text.inner"
            aria-label="Inspect Blender search text"
          >
            <svg
              viewBox="0 0 24 24"
              width="11"
              height="11"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" />
            </svg>Search</button
          >
        </div>
        <button class="native-inspect blender-tree-row" data-preview-color="outliner.space.text"
          >⌄ Scene Collection</button
        >
        <button
          class="native-inspect blender-tree-row blender-tree-indent"
          data-preview-color="outliner.space.text">⌄ ▱ Collection</button
        >
        {#each ['Camera', 'Cube', 'Light'] as object}
          <button
            class="native-inspect blender-tree-row blender-object"
            class:blender-selected-object={object === 'Cube'}
            style={object === 'Cube' ? surface('outliner.space.text_hi', 'outliner.active') : ''}
            data-preview-color={object === 'Cube'
              ? 'outliner.space.text_hi'
              : 'outliner.space.text'}
            data-preview-background={object === 'Cube' ? 'outliner.active' : 'outliner.space.back'}
            aria-label={object === 'Cube' ? 'Inspect Blender selected object text' : undefined}
          >
            <span
              style:color={css('user_interface.icon_object')}
              data-preview-color="user_interface.icon_object"
              aria-hidden="true">◇</span
            >
            {object}<span class="blender-eye" aria-hidden="true">◉</span>
          </button>
        {/each}
      </div>
      <div
        class="blender-properties"
        style={surface('properties.space.text', 'properties.space.back')}
        data-preview-background="properties.space.back"
      >
        <div class="blender-property-tabs" style:color={css('user_interface.icon_modifier')}>
          {#each ['⊞', '▤', '◇', '⌕', '◈', '◉'] as icon}
            <button
              class="native-inspect"
              data-preview-color="user_interface.icon_modifier"
              aria-label="Inspect Blender properties icon">{icon}</button
            >
          {/each}
        </div>
        <div class="blender-property-content">
          <button
            class="native-inspect blender-property-title"
            data-preview-color="properties.space.text">◇ Cube</button
          >
          <div
            class="blender-panel"
            style={surface('user_interface.panel_text', 'user_interface.panel_back')}
            data-preview-background="user_interface.panel_back"
          >
            <button
              class="native-inspect blender-panel-title"
              style={surface('user_interface.panel_title', 'user_interface.panel_header')}
              data-preview-color="user_interface.panel_title"
              data-preview-background="user_interface.panel_header">⌄ Transform</button
            >
            {#each ['Location', 'Rotation', 'Scale'] as property}
              <button
                class="native-inspect blender-property-label"
                data-preview-color="user_interface.panel_text">{property}</button
              >
              {#each ['X', 'Y', 'Z'] as axis}
                <button
                  class="native-inspect blender-number"
                  style={widget('num')}
                  data-preview-color="user_interface.wcol_num.text"
                  data-preview-background="user_interface.wcol_num.inner"
                  aria-label={`Inspect Blender ${property.toLowerCase()} ${axis}`}
                  ><span>{axis}</span>{property === 'Scale'
                    ? '1.000'
                    : property === 'Rotation'
                      ? '0°'
                      : '0 m'}</button
                >
              {/each}
            {/each}
          </div>
        </div>
      </div>
    </div>
  </div>
  <div
    class="blender-status"
    style={surface('statusbar.space.text', 'statusbar.space.back')}
    data-preview-background="statusbar.space.back"
  >
    <button class="native-inspect" data-preview-color="statusbar.space.text"
      >Select · Rotate View · Object Context Menu</button
    >
    <button class="native-inspect" data-preview-color="statusbar.space.text">Cube | 8 verts</button>
  </div>
  {#if repairCheck}
    <div class="blender-repair-sample" style:background={css('properties.space.back')}>
      <button
        class="native-inspect"
        style={surface(repairCheck.foreground, repairCheck.background)}
        data-preview-color={repairCheck.foreground}
        data-preview-background={repairCheck.background}
        aria-label={`Inspect ${blenderLabel(repairCheck.foreground)}`}>{repairCheck.label}</button
      >
    </div>
  {/if}
</div>

<style>
  .blender-preview {
    position: relative;
    border-radius: 5px;
    font:
      11px/1.35 Arial,
      sans-serif;
    border: 0;
  }
  .blender-preview button {
    padding: 3px 5px;
    min-width: 0;
    min-height: 0;
    line-height: inherit;
    font-size: inherit;
    border-radius: 3px;
  }
  .blender-topbar,
  .blender-workspaces,
  .blender-editor-header,
  .blender-status {
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
  }
  .blender-topbar {
    padding: 3px 6px;
  }
  .blender-app-mark {
    font-size: 17px;
    padding-right: 5px;
  }
  .blender-scene-name {
    margin-left: auto;
    padding-right: 10px;
  }
  .blender-workspaces {
    padding: 3px 5px 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .blender-workspaces button {
    padding: 6px 9px;
    flex-shrink: 0;
    border-radius: 4px 4px 0 0;
  }
  .blender-layout {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(125px, 1.22fr);
    gap: 3px;
    padding: 3px;
  }
  .blender-left,
  .blender-right {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .blender-viewport,
  .blender-outliner,
  .blender-properties,
  .blender-timeline {
    overflow: hidden;
    border-radius: 4px;
  }
  .blender-editor-header {
    height: 27px;
    padding: 2px 4px;
    white-space: nowrap;
    overflow: hidden;
    flex-shrink: 0;
  }
  .blender-editor-header button {
    flex-shrink: 0;
  }
  .blender-shading {
    margin-left: auto;
  }
  .blender-viewport {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .blender-viewport-canvas {
    position: relative;
    min-height: 278px;
    flex: 1;
  }
  .blender-preview .blender-surface {
    position: absolute;
    inset: 0;
    padding: 0;
    width: 100%;
    height: 100%;
  }
  .blender-grid {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .blender-view-label {
    position: absolute;
    top: 8px;
    left: 40px;
    text-align: left;
  }
  .blender-view-label span {
    font-size: 10px;
  }
  .blender-toolbar {
    position: absolute;
    top: 10px;
    left: 6px;
    display: grid;
    gap: 3px;
  }
  .blender-toolbar button {
    width: 28px;
    height: 28px;
    text-align: center;
    font-size: 18px;
    border: 1px solid;
  }
  .blender-preview .blender-cube {
    position: absolute;
    width: 140px;
    height: 140px;
    top: 50%;
    left: 52%;
    transform: translate(-50%, -50%);
    padding: 0;
  }
  .blender-cube svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .blender-axes {
    position: absolute;
    top: 14px;
    right: 12px;
    display: grid;
    grid-template-columns: 16px 16px;
  }
  .blender-axes button {
    padding: 0;
    font-weight: bold;
    text-align: center;
  }
  .blender-axes button:first-child {
    grid-column: 1 / 3;
  }
  .blender-timeline {
    height: 100px;
  }
  .blender-preview .blender-playback {
    margin: 0 auto;
    letter-spacing: 4px;
  }
  .blender-time-ruler {
    display: flex;
    justify-content: space-between;
    height: 21px;
  }
  .blender-time-ruler button {
    font-size: 9px;
  }
  .blender-frames {
    position: relative;
    height: 52px;
  }
  .blender-preview .blender-playhead {
    position: absolute;
    left: 9%;
    top: -21px;
    padding: 0;
    height: 73px;
    border-left: 2px solid currentColor;
    border-radius: 0;
  }
  .blender-playhead span {
    position: absolute;
    top: 1px;
    left: -6px;
    font-size: 10px;
    font-weight: bold;
  }
  .blender-preview .blender-keyframe {
    position: absolute;
    top: 9px;
    padding: 0;
  }
  .blender-outliner {
    min-height: 155px;
  }
  .blender-preview .blender-search {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
    border: 1px solid;
    margin-left: 4px;
  }
  .blender-preview .blender-tree-row {
    display: flex;
    align-items: center;
    width: 100%;
    height: 22px;
    gap: 5px;
    border-radius: 0;
    white-space: nowrap;
    text-align: left;
  }
  .blender-preview .blender-tree-indent {
    padding-left: 15px;
  }
  .blender-preview .blender-object {
    padding-left: 28px;
  }
  .blender-eye {
    margin-left: auto;
    font-size: 9px;
  }
  .blender-properties {
    flex: 1;
    display: flex;
  }
  .blender-property-tabs {
    padding: 5px 2px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .blender-property-tabs button {
    font-size: 14px;
  }
  .blender-property-content {
    min-width: 0;
    flex: 1;
    padding: 3px;
  }
  .blender-property-title {
    margin-bottom: 7px;
  }
  .blender-panel {
    padding-bottom: 8px;
    border-radius: 3px;
  }
  .blender-preview .blender-panel-title {
    width: 100%;
    padding: 5px 3px;
    text-align: left;
  }
  .blender-preview .blender-property-label {
    display: block;
    margin-top: 5px;
    padding: 1px 6px;
  }
  .blender-preview .blender-number {
    display: flex;
    justify-content: space-between;
    width: calc(100% - 12px);
    margin: 1px 6px;
    padding: 2px 7px;
    border: 1px solid;
  }
  .blender-status {
    justify-content: space-between;
    padding: 1px 5px;
  }
  .blender-status button {
    font-size: 9px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .blender-repair-sample {
    position: absolute;
    bottom: 125px;
    left: 48px;
    max-width: 50%;
    padding: 3px;
    border-radius: 4px;
  }
  .blender-repair-sample button {
    padding: 7px 10px;
  }
  @media (max-width: 600px) {
    .blender-preview {
      font-size: 9px;
    }
    .blender-layout {
      grid-template-columns: minmax(0, 1fr) 115px;
    }
    .blender-viewport-canvas {
      min-height: 260px;
    }
    .blender-preview .blender-cube {
      width: 110px;
      height: 110px;
    }
    .blender-toolbar button {
      width: 23px;
      height: 23px;
      font-size: 15px;
    }
    .blender-view-label {
      left: 31px;
    }
    .blender-view-label span {
      font-size: 8px;
    }
    .blender-status button:last-child,
    .blender-shading,
    .blender-scene-name {
      display: none;
    }
    .blender-property-tabs {
      padding: 3px 0;
    }
    .blender-property-tabs button {
      padding: 3px;
    }
    .blender-preview .blender-object {
      padding-left: 15px;
    }
    .blender-editor-header {
      gap: 0;
      padding: 2px;
    }
    .blender-editor-header button {
      padding: 3px;
    }
  }
</style>
