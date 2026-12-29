<script lang="ts">
  import { ui } from '$lib/styles';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<main {...ui.page}>
  {@render children()}
</main>
