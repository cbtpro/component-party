import { BASE_URL, createComparisonPath } from "$lib/frameworkUrl";
import { canonicalPairs } from "$lib/comparisonPairs";
import { isValidLocale, getLocaleConfig, SUPPORTED_LOCALES, type Locale } from "$lib/i18n";
import type { EntryGenerator } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () =>
  SUPPORTED_LOCALES.filter((l) => l !== "en").map((lang) => ({ lang }));

function homeUrl(locale: Locale): string {
  return locale === "en" ? `${BASE_URL}/` : `${BASE_URL}/${locale}/`;
}

function comparisonUrl(a: string, b: string, locale: Locale): string {
  return `${BASE_URL}${createComparisonPath(a, b, locale)}`;
}

export function GET({ params }: { params: { lang?: string } }) {
  // Default to "en" when no lang prefix (i.e., /sitemap.xml)
  const locale: Locale = isValidLocale(params.lang) ? params.lang : "en";
  const pairs = canonicalPairs();

  const urls: { loc: string; alternates: { lang: string; href: string }[] }[] = [];

  // Home page
  urls.push({
    loc: homeUrl(locale),
    alternates: SUPPORTED_LOCALES.map((l) => ({
      lang: getLocaleConfig(l).lang,
      href: homeUrl(l),
    })),
  });

  // Comparison pages
  for (const [a, b] of pairs) {
    urls.push({
      loc: comparisonUrl(a, b, locale),
      alternates: SUPPORTED_LOCALES.map((l) => ({
        lang: getLocaleConfig(l).lang,
        href: comparisonUrl(a, b, l),
      })),
    });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    ({ loc, alternates }) => `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
${alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`).join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
