<script lang="ts">
  import Comparison from "$lib/components/Comparison.svelte";
  import { BASE_URL } from "$lib/frameworkUrl";
  import { webApplicationJsonLd } from "$lib/seo";
  import { BUILD_DATE } from "$lib/buildDate";
  import { t, isValidLocale, SUPPORTED_LOCALES, getLocaleConfig, type Locale } from "$lib/i18n";
  import { page } from "$app/state";

  let { data } = $props();

  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");

  const title = $derived(t("seo.homeTitle", locale));
  const description = $derived(t("seo.homeDescription", locale));
  const canonicalUrl = $derived(locale === "en" ? `${BASE_URL}/` : `${BASE_URL}/${locale}/`);
  const webAppLd = $derived(webApplicationJsonLd(BUILD_DATE, locale));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:title" content={title} />
  <meta property="og:image" content={`${BASE_URL}/banner2.png`} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="twitter:image" content={`${BASE_URL}/banner2.png`} />
  {@html `<script type="application/ld+json">${JSON.stringify(webAppLd)}<\/script>`}
  {#each SUPPORTED_LOCALES as l}
    <link
      rel="alternate"
      hreflang={getLocaleConfig(l).lang}
      href={l === "en" ? `${BASE_URL}/` : `${BASE_URL}/${l}/`}
    />
  {/each}
</svelte:head>

<Comparison
  initialFrameworkIds={data.frameworkIds}
  initialSnippets={data.initialSnippets}
  persist={true}
/>
