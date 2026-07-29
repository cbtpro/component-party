<script lang="ts">
  import ComparisonPage from "../../../compare/[comparison]/+page.svelte";
  let { data } = $props();
</script>

<ComparisonPage {data} />
