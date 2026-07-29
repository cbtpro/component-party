<script lang="ts">
  import { page } from "$app/state";
  import { createComparisonPath } from "$lib/frameworkUrl";
  import { matchFrameworkId } from "@frameworks";
  import { t, isValidLocale, type Locale } from "$lib/i18n";

  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");

  const POPULAR: [string, string][] = [
    ["react", "vue3"],
    ["react", "svelte5"],
    ["vue3", "svelte5"],
    ["react", "angularRenaissance"],
  ];
  const popular = $derived(
    POPULAR.map(([a, b]) => ({
      href: createComparisonPath(a, b, locale),
      label: `${matchFrameworkId(a)?.title} vs ${matchFrameworkId(b)?.title}`,
    })),
  );

  const is404 = $derived(page.status === 404);
  const heading = $derived(
    is404 ? t("error.pageNotFound", locale) : t("error.somethingWrong", locale),
  );
  const detail = $derived(
    is404
      ? t("error.notFoundDetail", locale)
      : page.error?.message || t("error.unexpectedError", locale),
  );
  const homePath = $derived(locale === "en" ? "/" : `/${locale}/`);
</script>

<svelte:head>
  <title>{page.status} · Component Party</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main
  class="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20"
  data-testid="error-page"
>
  <img src="/popper.svg" alt="" class="size-12 mb-6" />
  <p class="text-7xl font-bold tracking-tight" data-testid="error-status">{page.status}</p>
  <h1 class="mt-3 text-2xl font-semibold">{heading}</h1>
  <p class="mt-3 max-w-md text-gray-400">{detail}</p>

  <a
    href={homePath}
    class="mt-8 rounded-md border border-blue-900 bg-gray-900 px-5 py-2.5 font-medium transition-all hover:bg-gray-800"
  >
    {t("error.backToComparisons", locale)}
  </a>

  {#if is404}
    <div class="mt-10">
      <p class="mb-3 text-sm uppercase tracking-wide text-gray-500">
        {t("error.popularComparisons", locale)}
      </p>
      <div class="flex flex-wrap justify-center gap-2">
        {#each popular as p (p.href)}
          <a
            href={p.href}
            class="rounded border border-gray-700 px-3 py-1 text-sm opacity-80 transition-all hover:bg-gray-800 hover:opacity-100"
          >
            {p.label}
          </a>
        {/each}
      </div>
    </div>
  {/if}
</main>
