<script lang="ts">
  import FzfPreview from './previews/FzfPreview.svelte';
  import GraphicsPreview from './previews/GraphicsPreview.svelte';
  import LauncherPreview from './previews/LauncherPreview.svelte';
  import { isLauncher } from '../core/launcher-profile';
  import { isGraphics } from '../core/graphics-profile';
  import FuzzelPreview from './previews/FuzzelPreview.svelte';
  import ApplicationPreview from './previews/ApplicationPreview.svelte';
  import { isApplication } from '../core/application-profile';
  import FastfetchPreview from './previews/FastfetchPreview.svelte';
  import LazygitPreview from './previews/LazygitPreview.svelte';
  import TmuxPreview from './previews/TmuxPreview.svelte';
  import YaziPreview from './previews/YaziPreview.svelte';

  import AntigravityIdePreview from './previews/AntigravityIdePreview.svelte';
  import ZedPreview from './previews/ZedPreview.svelte';
  import NeovimPreview from './previews/NeovimPreview.svelte';
  import BlenderPreview from './previews/BlenderPreview.svelte';
  import BatPreview from './previews/BatPreview.svelte';
  import ClaudeCodePreview from './previews/ClaudeCodePreview.svelte';
  import CodexPreview from './previews/CodexPreview.svelte';
  import BravePreview from './previews/BravePreview.svelte';
  import BraveOriginPreview from './previews/BraveOriginPreview.svelte';
  import HyprlandPreview from './previews/HyprlandPreview.svelte';
  import QtPreview from './previews/QtPreview.svelte';
  import LabwcPreview from './previews/LabwcPreview.svelte';
  import MangoPreview from './previews/MangoPreview.svelte';
  import NiriPreview from './previews/NiriPreview.svelte';
  import SwayPreview from './previews/SwayPreview.svelte';
  import ScrollPreview from './previews/ScrollPreview.svelte';
  import UmbrielPreview from './previews/UmbrielPreview.svelte';

  import GhosttyPreview from './previews/GhosttyPreview.svelte';
  import KittyPreview from './previews/KittyPreview.svelte';
  import WeztermPreview from './previews/WeztermPreview.svelte';
  import StarshipPreview from './previews/StarshipPreview.svelte';
  import HelixPreview from './previews/HelixPreview.svelte';
  import Gtk3Preview from './previews/Gtk3Preview.svelte';
  import Gtk4Preview from './previews/Gtk4Preview.svelte';
  import KdePreview from './previews/KdePreview.svelte';
  import VicinaePreview from './previews/VicinaePreview.svelte';
  import BtopPreview from './previews/BtopPreview.svelte';
  import AlacrittyPreview from './previews/AlacrittyPreview.svelte';
  import CavaPreview from './previews/CavaPreview.svelte';
  import FootPreview from './previews/FootPreview.svelte';
  import EmacsPreview from './previews/EmacsPreview.svelte';
  import type { NativePreviewProps } from './previews/types';

  let { result, inspect, original = false, colors, repairCheck }: NativePreviewProps = $props();
</script>

{#if isLauncher(result.target)}
  <LauncherPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if isGraphics(result.target)}
  <GraphicsPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'fzf'}
  <FzfPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'fuzzel'}
  <FuzzelPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if isApplication(result.target)}
  <ApplicationPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'fastfetch'}
  <FastfetchPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'lazygit'}
  <LazygitPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'tmux'}
  <TmuxPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'yazi'}
  <YaziPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'blender'}
  <BlenderPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'zed'}
  <ZedPreview {result} {original} {colors} {repairCheck} {inspect} />
{:else if result.target === 'neovim'}
  <NeovimPreview {result} {original} {colors} {repairCheck} {inspect} />
{:else if result.target === 'antigravity-ide' || result.target === 'vscode'}
  <AntigravityIdePreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'bat'}
  <BatPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'claude-code'}
  <ClaudeCodePreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'codex'}
  <CodexPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'brave'}
  <BravePreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'brave-origin'}
  <BraveOriginPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'qt'}
  <QtPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'hyprland'}
  <HyprlandPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'labwc'}
  <LabwcPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'mango'}
  <MangoPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'niri'}
  <NiriPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'sway'}
  <SwayPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'scroll'}
  <ScrollPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'umbriel'}
  <UmbrielPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'ghostty'}
  <GhosttyPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'kitty'}
  <KittyPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'wezterm'}
  <WeztermPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'starship'}
  <StarshipPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'helix'}
  <HelixPreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'gtk3'}
  <Gtk3Preview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'gtk4'}
  <Gtk4Preview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'vicinae'}
  <VicinaePreview {result} {inspect} {original} {colors} {repairCheck} />
{:else if result.target === 'kde'}
  <KdePreview {result} {inspect} {original} {colors} />
{:else if result.target === 'btop'}
  <BtopPreview {result} {inspect} {original} {colors} />
{:else if result.target === 'alacritty'}
  <AlacrittyPreview {result} {inspect} {original} {colors} />
{:else if result.target === 'cava'}
  <CavaPreview {result} {inspect} {original} {colors} />
{:else if result.target === 'foot'}
  <FootPreview {result} {inspect} {original} {colors} />
{:else if result.target === 'emacs'}
  <EmacsPreview {result} {inspect} {original} {colors} {repairCheck} />
{/if}
