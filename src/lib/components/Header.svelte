<script lang="ts">
  import GithubStarButton from "./GithubStarButton.svelte";
  import { page } from "$app/state";
  import { isValidLocale, t, SUPPORTED_LOCALES, type Locale } from "$lib/i18n";

  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");
  const homeHref = $derived(locale === "en" ? "/" : `/${locale}/`);
  const otherLocale = $derived(SUPPORTED_LOCALES.find((l) => l !== locale)!);
  const switchHref = $derived(otherLocale === "en" ? "/" : `/${otherLocale}/`);
</script>

<header class="backdrop-blur bg-gray-900/80 border-b border-gray-700">
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center py-3">
      <a class="font-semibold text-lg flex items-center space-x-3" href={homeHref}>
        <img src="/popper.svg" alt="logo" class="size-5" />
        <h1>Component Party</h1>
      </a>

      <div class="flex items-center space-x-4">
        <a
          href={switchHref}
          class="text-sm text-gray-400 hover:text-white transition-colors px-2 py-1 rounded border border-gray-700 hover:border-gray-500"
        >
          {t("lang.switch", locale)}
        </a>
        <GithubStarButton />
      </div>
    </div>
  </div>
</header>
