<script lang="ts">
  import './layout.css';

  if (import.meta.env.DEV && !import.meta.env.SSR) {
    void import('virtual:stylex:runtime');
  }

  let { children } = $props();
</script>

{@render children?.()}
