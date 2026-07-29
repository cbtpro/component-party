import { error } from "@sveltejs/kit";
import { isValidLocale, SUPPORTED_LOCALES } from "$lib/i18n";
import snippetsImporterByFrameworkId from "$generated/framework/index.js";
import type { EntryGenerator, PageLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () =>
  SUPPORTED_LOCALES.filter((l) => l !== "en").map((lang) => ({ lang }));

export const load: PageLoad = async ({ params }) => {
  if (!isValidLocale(params.lang)) {
    error(404);
  }
  const frameworkIds = ["react", "svelte5"];
  const pairs = await Promise.all(
    frameworkIds.map(
      async (id) => [id, (await snippetsImporterByFrameworkId[id]()).default] as const,
    ),
  );
  return { frameworkIds, initialSnippets: Object.fromEntries(pairs), locale: params.lang };
};
