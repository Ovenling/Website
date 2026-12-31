<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
  let showLyrics = $state(false);
  const tracks = [
    ['Bohemian Rhapsody', 'Queen', 'A Night at the Opera', '5:54'],
    ['Lights', 'Ellie Goulding', 'Lights', '3:16'],
    ['Pumped Up Kicks', 'Foster the People', 'Torches', '3:59'],
    ['Running Up That Hill', 'Kate Bush', 'Hounds of Love', '5:02'],
    ['Mr. Brightside', 'The Killers', 'Hot Fuss', '3:42'],
    ['Pursuit of Happiness', 'Kid Cudi', 'Man on the Moon II', '5:26'],
    ['Stressed Out', 'Twenty One Pilots', 'Blurryface', '3:22'],
    ['Counting Stars', 'OneRepublic', 'Native', '4:17'],
    ['Centuries', 'Fall Out Boy', 'American Beauty / American Psycho', '3:48'],
    ['Uptown Funk', 'Mark Ronson feat. Bruno Mars', 'Uptown Special', '4:31'],
  ];
  const playlists = [
    'Workout Bangers (87 tracks)',
    'Coffee & Code (43 tracks)',
    'Late Night Drive (31 tracks)',
    'Focus Flow (58 tracks)',
    'Sunday Chill (22 tracks)',
  ];
</script>

<section
  class="native ytm"
  aria-label="ytm-player preview"
  style:background={c('background')}
  style:color={c('text')}
  style:border-color={c('border')}
  data-preview-background="background"
>
  <header style:background={c('playback_bar_bg')} data-preview-background="playback_bar_bg">
    <strong>{@render token('active_tab', '≡ Playlists', 'playback_bar_bg')}</strong>
    <button
      class="lyrics-toggle"
      aria-label="Show lyrics in ytm-player preview"
      aria-pressed={showLyrics}
      style:color={c('inactive_tab')}
      onclick={() => (showLyrics = !showLyrics)}>♫ Lyrics</button
    >
  </header>
  <div class="workspace" class:with-lyrics={showLyrics}>
    <aside style:border-color={c('border')}>
      <div class="shortcuts">
        {@render token('secondary', '♡ Liked Songs')}{@render token(
          'secondary',
          '◷ Recently Played',
        )}{@render token('secondary', '♫ Discovery Mix')}
      </div>
      <h4 style:border-color={c('border')}>{@render token('foreground', 'Playlists')}</h4>
      {#each playlists as playlist, index}<p class:active={index === 0} title={playlist}>
          {@render token(index === 0 ? 'active_tab' : 'secondary', playlist)}
        </p>{/each}
      <small>{@render token('muted_text', '5 items')}</small>
    </aside>
    <main>
      <div class="playlist-heading">
        <h3>{@render token('foreground', 'Workout Bangers')}</h3>
        <p>{@render token('secondary', 'listener · 87 tracks')}</p>
        <div class="playlist-actions">
          {@render token('accent', '[▶ Start Radio]')}<span
            >{@render token('muted_text', 'Shuffle lock: off')}</span
          >
        </div>
      </div>
      <table aria-label="Playlist tracks" style:border-color={c('border')}>
        <colgroup
          ><col class="number" /><col class="title" /><col class="artist" /><col
            class="album"
          /><col class="duration" /></colgroup
        >
        <thead style:color={c('muted_text')}
          ><tr
            ><th>#</th><th>Title</th><th class="artist">Artist</th><th class="album">Album</th><th
              class="duration">Duration</th
            ></tr
          ></thead
        >
        <tbody
          >{#each tracks as [title, artist, album, duration], index}<tr
              class:playing={index === 4}
              style:background={index % 2 ? c('selected_item') : undefined}
              data-preview-background={index % 2 ? 'selected_item' : 'background'}
              ><td>{@render token('muted_text', String(index + 1))}</td><td
                ><span class="playing-marker"
                  >{#if index === 4}{@render token('primary', '▶')}{/if}</span
                >{@render token('text', title)}</td
              ><td class="artist">{@render token('secondary', artist)}</td><td class="album"
                >{@render token('muted_text', album)}</td
              ><td class="duration">{@render token('secondary', duration)}</td></tr
            >{/each}</tbody
        >
      </table>
    </main>
    {#if showLyrics}<div class="lyrics" style:border-color={c('border')}>
        <h4>{@render token('accent', 'Lyrics')}</h4>
        <p>{@render token('lyrics_played', 'The day is slowing down')}</p>
        <p class="current">{@render token('lyrics_current', 'Find a little light')}</p>
        <p>{@render token('lyrics_upcoming', 'And let the evening in')}</p>
        <small>{@render token('muted_text', 'Sample lyrics')}</small>
      </div>{/if}
  </div>
  <div class="selection-info" style:border-color={c('border')}>
    {@render token('muted_text', 'Workout Bangers')}
  </div>
  <div
    class="playback"
    style:background={c('playback_bar_bg')}
    data-preview-background="playback_bar_bg"
  >
    <div class="playing-title">
      <strong>{@render token('text', 'Ⅱ Mr. Brightside', 'playback_bar_bg')}</strong>{@render token(
        'foreground',
        '—The Killers',
        'playback_bar_bg',
      )}{@render token('secondary', '—Hot Fuss', 'playback_bar_bg')}
    </div>
    <div class="playback-settings">
      {@render token('accent', '♥', 'playback_bar_bg')}
      {@render token('success', '75%', 'playback_bar_bg')}
      {@render token('warning', '↻ off', 'playback_bar_bg')}
      {@render token('error', '⤨ off', 'playback_bar_bg')}
    </div>
    <div class="progress-row">
      {@render token('secondary', '1:23', 'playback_bar_bg')}
      <div
        class="progress"
        style:background={c('progress_empty')}
        data-preview-color="progress_empty"
      >
        <div style:background={c('progress_filled')} data-preview-color="progress_filled"></div>
      </div>
      {@render token('secondary', '3:42', 'playback_bar_bg')}
    </div>
  </div>
  <footer style:background={c('surface')} data-preview-background="surface">
    <span class="transport">{@render token('secondary', '⏮ ⏯ ⏭', 'surface')}</span><strong
      >{@render token('active_tab', 'Library', 'surface')}</strong
    >{#each ['Search', 'Browse', 'Queue', 'Import'] as name}{@render token(
        'inactive_tab',
        name,
        'surface',
      )}{/each}<span class="help">{@render token('muted_text', '?', 'surface')}</span>
  </footer>
</section>

<style>
  .ytm {
    border: 1px solid;
    border-radius: 5px;
    overflow: hidden;
    font:
      12px/1.6 ui-monospace,
      'Cascadia Code',
      Consolas,
      monospace;
  }
  header {
    display: flex;
    justify-content: space-between;
    padding: 1px 8px;
    height: 23px;
    align-items: center;
  }
  .lyrics-toggle {
    border: 0;
    padding: 0;
    min-height: 0;
    border-radius: 0;
    background: transparent;
    font: inherit;
    cursor: pointer;
  }
  .workspace {
    display: grid;
    grid-template-columns: 21% minmax(0, 1fr);
    min-height: 426px;
  }
  aside {
    border-right: 1px solid;
    display: flex;
    flex-direction: column;
    padding: 0 7px;
    min-width: 0;
  }
  .shortcuts {
    display: flex;
    flex-direction: column;
  }
  h4 {
    font-size: inherit;
    font-weight: bold;
    margin: 0;
    padding: 2px 0;
    border-top: 1px solid;
  }
  aside p {
    margin: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  aside :global(.app-token) {
    white-space: nowrap;
    overflow-wrap: normal;
  }
  .active {
    font-weight: bold;
  }
  aside small {
    margin-top: auto;
  }
  main {
    min-width: 0;
    width: 100%;
    margin: 0;
    overflow: hidden;
  }
  .playlist-heading {
    padding: 3px 7px 2px;
  }
  h3 {
    font-size: inherit;
    margin: 0;
  }
  .playlist-heading p {
    margin: 0;
  }
  .playlist-actions {
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
  table {
    border-collapse: collapse;
    table-layout: fixed;
    width: 100%;
    border-top: 1px solid;
  }
  th {
    font-weight: normal;
    border-bottom: 1px solid;
  }
  th,
  td {
    padding: 0 6px;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    height: 20px;
  }
  td :global(.app-token) {
    white-space: nowrap;
    overflow-wrap: normal;
  }
  col.number {
    width: 4%;
  }
  col.title {
    width: 32%;
  }
  col.artist {
    width: 26%;
  }
  col.album {
    width: 29%;
  }
  col.duration {
    width: 9%;
  }
  .playing {
    font-weight: bold;
  }
  .playing-marker {
    display: inline-block;
    width: 18px;
  }
  .selection-info {
    text-align: center;
    border-top: 1px solid;
    border-bottom: 1px solid;
    height: 20px;
  }
  .playback {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0 14px;
    padding: 6px 8px 5px 7%;
    min-height: 54px;
    align-content: center;
  }
  .playing-title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .playing-title :global(.app-token) {
    white-space: nowrap;
  }
  .playback-settings {
    display: flex;
    gap: 9px;
    align-items: center;
  }
  .progress-row {
    display: flex;
    align-items: center;
    gap: 6px;
    grid-column: 1 / -1;
  }
  .progress {
    flex: 1;
    height: 14px;
    margin-right: 15%;
  }
  .progress div {
    height: 100%;
    width: 37.4%;
  }
  footer {
    display: flex;
    gap: 10px;
    padding: 0 6px;
    min-height: 21px;
    align-items: center;
  }
  .help {
    margin-left: auto;
  }
  small {
    font: inherit;
  }
  .with-lyrics {
    grid-template-columns: 21% minmax(0, 1fr) 25%;
  }
  .lyrics {
    padding: 8px;
    border-left: 1px solid;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .lyrics h4 {
    border: 0;
  }
  .lyrics p {
    margin: 12px 0;
  }
  .current {
    font-weight: bold;
  }
  @container (max-width: 760px) {
    col.album,
    td.album,
    th.album {
      display: none;
    }
    col.title {
      width: 45%;
    }
    col.artist {
      width: 35%;
    }
    col.duration {
      width: 15%;
    }
    .with-lyrics {
      grid-template-columns: 21% minmax(0, 1fr);
    }
    .lyrics {
      grid-column: 1 / -1;
      border-left: 0;
      border-top: 1px solid;
    }
  }
  @container (max-width: 480px) {
    .ytm {
      font-size: 10px;
    }
    .workspace,
    .with-lyrics {
      grid-template-columns: 28% minmax(0, 1fr);
      min-height: 365px;
    }
    .playlist-actions span {
      display: none;
    }
    col.artist,
    td.artist,
    th.artist {
      display: none;
    }
    col.title {
      width: 78%;
    }
    col.duration {
      width: 16%;
    }
    .playing-marker {
      width: 10px;
    }
    td,
    th {
      padding: 0 3px;
    }
    .playback {
      padding-left: 8px;
      grid-template-columns: 1fr;
    }
    .playback-settings {
      grid-row: 3;
      margin-top: 3px;
    }
    .progress {
      margin-right: 0;
    }
    footer {
      gap: 7px;
    }
    .transport {
      display: none;
    }
  }
</style>
