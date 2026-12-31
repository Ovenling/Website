<script lang="ts">
  import BraveWindow from './BraveWindow.svelte';
  import type { NativePreviewProps } from './types';
  let props: NativePreviewProps = $props();
</script>

<BraveWindow {...props} origin />
