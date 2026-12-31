<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  import icon0 from '../../assets/preview/search.svg?inline';
  import icon1 from '../../assets/preview/device-gamepad.svg?inline';
  import icon2 from '../../assets/preview/building-store.svg?inline';
  import icon3 from '../../assets/preview/tag.svg?inline';
  import icon4 from '../../assets/preview/adjustments-horizontal.svg?inline';
  import icon5 from '../../assets/preview/device-desktop.svg?inline';
  import icon6 from '../../assets/preview/download.svg?inline';
  import icon7 from '../../assets/preview/glass.svg?inline';
  import icon8 from '../../assets/preview/users.svg?inline';
  import icon9 from '../../assets/preview/accessible.svg?inline';
  import icon10 from '../../assets/preview/book.svg?inline';
  import icon11 from '../../assets/preview/message-circle.svg?inline';
  import icon12 from '../../assets/preview/heart.svg?inline';
  import icon13 from '../../assets/preview/coffee.svg?inline';
  import icon14 from '../../assets/preview/code.svg?inline';
  import icon15 from '../../assets/preview/power.svg?inline';
  import icon16 from '../../assets/preview/chevron-down.svg?inline';
  import icon17 from '../../assets/preview/refresh.svg?inline';
  import icon18 from '../../assets/preview/list.svg?inline';
  import icon19 from '../../assets/preview/sort-ascending.svg?inline';
  import icon20 from '../../assets/preview/filter.svg?inline';
  import icon21 from '../../assets/preview/help.svg?inline';
  import icon22 from '../../assets/preview/player-play.svg?inline';
  import icon23 from '../../assets/preview/x.svg?inline';
  import icon24 from '../../assets/preview/chevron-up.svg?inline';
  import icon25 from '../../assets/preview/layers-intersect.svg?inline';
  import icon26 from '../../assets/preview/circle.svg?inline';
  import icon27 from '../../assets/preview/rectangle.svg?inline';
  import abstractTeal from '../../assets/preview/abstract-teal.webp?inline';
  import abstractCoral from '../../assets/preview/abstract-coral.webp?inline';
  import abstractIndigo from '../../assets/preview/abstract-indigo.webp?inline';
  let { c, token }: ApplicationSurfaceProps = $props();
  const icons = {
    search: icon0,
    'device-gamepad': icon1,
    'building-store': icon2,
    tag: icon3,
    'adjustments-horizontal': icon4,
    'device-desktop': icon5,
    download: icon6,
    glass: icon7,
    users: icon8,
    accessible: icon9,
    book: icon10,
    'message-circle': icon11,
    heart: icon12,
    coffee: icon13,
    code: icon14,
    power: icon15,
    'chevron-down': icon16,
    refresh: icon17,
    list: icon18,
    'sort-ascending': icon19,
    filter: icon20,
    help: icon21,
    'player-play': icon22,
    x: icon23,
    'chevron-up': icon24,
    'layers-intersect': icon25,
    circle: icon26,
    rectangle: icon27,
  };
  const groups = [
    [
      ['Library', 'device-gamepad'],
      ['Stores', 'building-store'],
      ['Deals', 'tag'],
    ],
    [
      ['Settings', 'adjustments-horizontal'],
      ['Console Mode', 'device-desktop'],
      ['Downloads', 'download'],
      ['Wine Manager', 'glass'],
      ['Manage Accounts', 'users'],
      ['Accessibility', 'accessible'],
    ],
    [
      ['Documentation', 'book'],
      ['Discord', 'message-circle'],
      ['Patreon', 'heart'],
      ['Ko-fi', 'coffee'],
      ['GitHub Sponsors', 'code'],
      ['Quit', 'power'],
    ],
  ] as const;
  const artwork = [abstractTeal, abstractCoral, abstractIndigo];
  const games = Array.from({ length: 18 }, (_, i) => ({
    name: `Sample game ${i + 1}`,
    art: artwork[(i + Math.floor(i / 6)) % artwork.length],
  }));
</script>

{#snippet icon(name: keyof typeof icons)}
  <i aria-hidden="true" style:mask-image={`url("${icons[name]}")`}></i>
{/snippet}
{#snippet control(
  name: keyof typeof icons,
  label: string,
  key = '--action-icon',
  background = '--body-background',
)}
  <button
    class="native-inspect icon-control"
    title={label}
    aria-label={label}
    data-preview-color={key}
    data-preview-background={background}
    style:color={c(key)}>{@render icon(name)}</button
  >
{/snippet}
<section
  class="native heroic"
  aria-label="Heroic preview"
  style:background={c('--body-background')}
  style:color={c('--text-default')}
  data-preview-background="--body-background"
>
  <header style:background={c('--titlebar-color')} style:color={c('--titlebar-symbol-color')}>
    {@render icon('layers-intersect')}<span>Heroic Games Launcher</span>
    <div>{@render icon('chevron-down')}{@render icon('chevron-up')}{@render icon('x')}</div>
  </header>
  <div class="workspace">
    <aside style:background={c('--navbar-background')}>
      <div class="brand" style:color={c('--accent')}>{@render icon('layers-intersect')}</div>
      {#each groups as group, groupIndex}
        <div class="nav-group" style:border-color={c('--divider')}>
          {#each group as [name, symbol], i}
            <div
              class="nav"
              class:selected={groupIndex === 0 && i === 0}
              style:background={groupIndex === 0 && i === 0
                ? c('--navbar-active-background')
                : undefined}
              style:color={c(groupIndex === 0 && i === 0 ? '--navbar-active' : '--navbar-inactive')}
            >
              {@render icon(symbol)}{@render token(
                groupIndex === 0 && i === 0 ? '--navbar-active' : '--navbar-inactive',
                name,
                groupIndex === 0 && i === 0 ? '--navbar-active-background' : '--navbar-background',
              )}
            </div>
          {/each}
        </div>
      {/each}
      <footer>
        {@render token(
          '--text-secondary',
          'Heroic Version: 2.22.0',
          '--navbar-background',
        )}{@render icon('help')}
      </footer>
    </aside>
    <main>
      <div class="search-row">
        <div
          class="search"
          style:background={c('--input-background')}
          style:color={c('--text-secondary')}
        >
          {@render icon('search')}{@render token(
            '--text-secondary',
            'Search for Games',
            '--input-background',
          )}
        </div>
        {#each ['Categories', 'Filters'] as label}<div
            class="dropdown"
            style:background={c('--background')}
            style:color={c('--text-default')}
          >
            {@render token('--text-default', label, '--background')}<span
              style:border-color={c('--divider')}>{@render icon('chevron-down')}</span
            >
          </div>{/each}
      </div>
      <div class="library-toolbar">
        <div class="library-heading">
          {@render token('--text-default', 'All Games', '--body-background')}<span
            class="count"
            style:background={c('--background')}>731</span
          ><span class="add" style:background={c('--accent')}
            >{@render token('--text-tertiary', 'ADD GAME', '--accent')}</span
          >
        </div>
        <div class="tools">
          {#each [['list', 'List view'], ['sort-ascending', 'Sort games'], ['building-store', 'Store filter'], ['filter', 'Installed filter'], ['refresh', 'Refresh library'], ['help', 'Library help']] as [name, label]}
            {@render control(name as keyof typeof icons, label)}
          {/each}
        </div>
      </div>
      <div class="alphabet" style:color={c('--accent')}>
        {#each 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#' as letter}<span>{letter}</span>{/each}
      </div>
      <div class="games">
        {#each games as game, i}
          <article aria-label={game.name}>
            <div class="cover">
              <img src={game.art} alt={`${game.name} cover`} />
              <div
                class="store"
                style:background={c('--background-darker')}
                style:color={c('--text-default')}
                aria-label="Generic store indicator"
              >
                {@render icon(i % 5 === 0 ? 'rectangle' : 'circle')}
              </div>
              <div class="game-title" style:background={c('--gamecard-title-color')}>
                {@render token('--text-secondary', game.name, '--gamecard-title-color')}
              </div>
            </div>
            <div class="game-controls" style:background={c('--icons-background')}>
              <div>
                {#if i === 10}{@render control(
                    'refresh',
                    `Update ${game.name}`,
                    '--accent',
                    '--icons-background',
                  )}{/if}
              </div>
              {@render control(
                'adjustments-horizontal',
                `Settings for ${game.name}`,
                '--neutral-06',
                '--icons-background',
              )}
              <button
                class="native-inspect play"
                style:background={c('--success')}
                style:color={c('--icons-background')}
                data-preview-color="--success"
                data-preview-background="--icons-background"
                title={`Play button color: ${game.name}`}
                aria-label={`Play button color: ${game.name}`}>{@render icon('player-play')}</button
              >
            </div>
          </article>
        {/each}
      </div>
    </main>
  </div>
</section>

<style>
  .heroic {
    font:
      12px/1.4 system-ui,
      sans-serif;
    border: 1px solid #80808066;
    border-radius: 5px;
    overflow: hidden;
    container-type: inline-size;
  }
  header {
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 5px;
    font-size: 9px;
  }
  header > div {
    display: flex;
    gap: 3px;
  }
  i {
    display: inline-block;
    width: 15px;
    height: 15px;
    background: currentColor;
    mask-size: contain;
    mask-position: center;
    mask-repeat: no-repeat;
    flex: none;
  }
  .workspace {
    display: grid;
    grid-template-columns: 17% minmax(0, 1fr);
    height: 61cqw;
    min-height: 460px;
  }
  aside {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .brand {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 52px;
    flex: none;
  }
  .brand i {
    width: 30px;
    height: 30px;
  }
  .nav-group {
    padding: 3px 0;
    border-bottom: 1px solid;
  }
  .nav-group:last-of-type {
    border-bottom: 0;
  }
  .nav {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px;
    font-size: clamp(9px, 1.12cqw, 13px);
    white-space: nowrap;
  }
  .nav i {
    width: 14px;
    height: 14px;
  }
  footer {
    margin-top: auto;
    padding: 12px 9px;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9px;
  }
  footer i {
    width: 12px;
    height: 12px;
  }
  .heroic main {
    margin: 0;
    width: 100%;
    max-width: none;
    padding: 12px 18px 0 12px;
    min-width: 0;
    overflow-y: auto;
    scrollbar-width: thin;
    display: block;
  }
  .search-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 12px;
    border-radius: 12px;
    min-width: 0;
    flex: 1;
    margin-right: 9%;
    font-size: 10px;
  }
  .dropdown {
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 3px;
    padding: 7px 9px;
    font-size: 10px;
    white-space: nowrap;
  }
  .dropdown span {
    border-left: 1px solid;
    padding-left: 8px;
    display: flex;
  }
  .library-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    gap: 10px;
  }
  .library-heading,
  .tools {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .library-heading {
    font-size: 13px;
    white-space: nowrap;
  }
  .count {
    font-size: 10px;
    padding: 5px;
    border-radius: 2px;
  }
  .add {
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 10px;
    margin-left: 6px;
  }
  .tools {
    gap: 12px;
  }
  .icon-control {
    background: none;
    border: 0;
    padding: 0;
    min-width: 0;
    min-height: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .alphabet {
    display: flex;
    justify-content: space-evenly;
    padding: 18px 6% 20px;
    font-size: 10px;
    font-weight: 650;
  }
  .games {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 17px;
  }
  article {
    overflow: hidden;
    border-radius: 3px;
    min-width: 0;
  }
  .cover {
    position: relative;
    overflow: hidden;
    aspect-ratio: 3/4;
  }
  .cover img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .store {
    position: absolute;
    top: 4px;
    right: 4px;
    padding: 3px;
    border-radius: 5px;
    display: flex;
  }
  .store i {
    width: 20px;
    height: 20px;
  }
  .game-title {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 7px;
    transform: translateY(100%);
    font-size: 11px;
    transition: transform 0.15s;
  }
  article:hover .game-title,
  article:focus-within .game-title {
    transform: translateY(0);
  }
  .game-controls {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
    justify-items: center;
    height: 30px;
  }
  .game-controls i {
    width: 20px;
    height: 20px;
  }
  .play {
    padding: 3px;
    border: 0;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    min-width: 0;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .play i {
    width: 13px;
    height: 13px;
  }
  @container (max-width:700px) {
    .workspace {
      grid-template-columns: 130px minmax(0, 1fr);
      height: 600px;
    }
    .games {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }
    .search {
      margin: 0;
    }
    .search-row {
      flex-wrap: wrap;
      gap: 6px;
    }
    .search {
      flex-basis: 100%;
    }
    .library-toolbar {
      flex-wrap: wrap;
      margin-top: 12px;
    }
    .alphabet {
      padding: 12px 0;
      font-size: 8px;
    }
    .nav {
      font-size: 10px;
      padding: 5px 8px;
    }
    .heroic main {
      padding: 10px;
    }
    .tools {
      gap: 10px;
    }
  }
  @container (max-width:430px) {
    .workspace {
      grid-template-columns: 42px minmax(0, 1fr);
      height: 540px;
    }
    .nav {
      justify-content: center;
      padding: 7px 0;
    }
    .heroic .nav :global(.launcher-token),
    footer {
      display: none;
    }
    .brand {
      height: 42px;
    }
    .brand i {
      width: 24px;
      height: 24px;
    }
    .games {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .alphabet {
      overflow: hidden;
      gap: 8px;
      justify-content: flex-start;
    }
    .library-heading {
      font-size: 11px;
      gap: 6px;
    }
    .add {
      padding: 5px 7px;
      margin: 0;
    }
    .dropdown {
      font-size: 9px;
    }
  }
</style>
