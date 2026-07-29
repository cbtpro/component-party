<script lang="ts">
  import "../app.css";
  import Header from "$lib/components/Header.svelte";
  import Footer from "$lib/components/Footer.svelte";
  import { page } from "$app/state";
  import { isValidLocale, getLocaleConfig, type Locale } from "$lib/i18n";

  let { children } = $props();

  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");
  const localeConfig = $derived(getLocaleConfig(locale));

  $effect(() => {
    document.documentElement.lang = localeConfig.lang;
  });
</script>

<Header />
{@render children()}
<Footer />
