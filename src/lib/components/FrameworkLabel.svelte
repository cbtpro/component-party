<script lang="ts">
  import { matchFrameworkId } from "@frameworks";
  import type { FrameworkVersion } from "@frameworks";
  import { page } from "$app/state";
  import { isValidLocale, t, type Locale } from "$lib/i18n";

  interface Props {
    id: string;
    size?: number;
  }

  let { id, size = 20 }: Props = $props();

  const framework: FrameworkVersion | undefined = $derived(matchFrameworkId(id));
  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");

  const baseURL = "/";
</script>

<div class="flex items-center space-x-1.5">
  {#if framework?.img}
    <img
      src={baseURL + framework.img}
      width={size}
      height={size}
      class="shrink-0"
      alt={t("frameworkLogo.alt", locale, { title: framework.title })}
    />
  {/if}
  <span class="shrink-0 inline-block">{framework?.title || id}</span>
</div>
