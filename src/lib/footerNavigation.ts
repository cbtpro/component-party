import { createSearchParamUrl } from "./frameworkUrl";
import { t, type Locale } from "./i18n";

const u = (ids: string[], locale: Locale) => createSearchParamUrl(ids, locale);

export function getFooterNavigation(
  locale: Locale,
): { title: string; links: { name: string; url: string }[] }[] {
  if (locale === "zh") {
    return [
      {
        title: t("footer.mostPopular", locale),
        links: [
          { name: "React vs Vue", url: u(["react", "vue3"], locale) },
          { name: "React vs Angular", url: u(["react", "angularRenaissance"], locale) },
          { name: "Vue vs React", url: u(["vue3", "react"], locale) },
          { name: "Vue vs Angular", url: u(["vue3", "angularRenaissance"], locale) },
          { name: "Angular vs React", url: u(["angularRenaissance", "react"], locale) },
          { name: "Angular vs Vue", url: u(["angularRenaissance", "vue3"], locale) },
          { name: "Ember vs React", url: u(["emberPolaris", "react"], locale) },
          { name: "Ember vs Vue", url: u(["emberPolaris", "vue3"], locale) },
        ],
      },
      {
        title: t("footer.popularVsRising", locale),
        links: [
          { name: "React vs Svelte", url: u(["react", "svelte5"], locale) },
          { name: "React vs Solid", url: u(["react", "solid"], locale) },
          { name: "Vue vs Svelte", url: u(["vue3", "svelte5"], locale) },
          { name: "Vue vs Solid", url: u(["vue3", "solid"], locale) },
          { name: "Angular vs Svelte", url: u(["angularRenaissance", "svelte5"], locale) },
          { name: "Angular vs Solid", url: u(["angularRenaissance", "solid"], locale) },
        ],
      },
      {
        title: t("footer.legacyVsCurrent", locale),
        links: [
          { name: "Svelte 4 vs Svelte 5", url: u(["svelte4", "svelte5"], locale) },
          { name: "Vue 2 vs Vue 3", url: u(["vue2", "vue3"], locale) },
          {
            name: "Angular vs Angular Renaissance",
            url: u(["angular", "angularRenaissance"], locale),
          },
          { name: "Aurelia 1 vs Aurelia 2", url: u(["aurelia1", "aurelia2"], locale) },
        ],
      },
      {
        title: t("footer.currentVsUpcoming", locale),
        links: [
          {
            name: "Ember Octane vs Ember Polaris",
            url: u(["emberOctane", "emberPolaris"], locale),
          },
        ],
      },
    ];
  }

  return [
    {
      title: "Most Popular Frameworks",
      links: [
        { name: "React vs Vue", url: u(["react", "vue3"], locale) },
        { name: "React vs Angular", url: u(["react", "angularRenaissance"], locale) },
        { name: "Vue vs React", url: u(["vue3", "react"], locale) },
        { name: "Vue vs Angular", url: u(["vue3", "angularRenaissance"], locale) },
        { name: "Angular vs React", url: u(["angularRenaissance", "react"], locale) },
        { name: "Angular vs Vue", url: u(["angularRenaissance", "vue3"], locale) },
        { name: "Ember vs React", url: u(["emberPolaris", "react"], locale) },
        { name: "Ember vs Vue", url: u(["emberPolaris", "vue3"], locale) },
      ],
    },
    {
      title: "Popular frameworks vs Rising frameworks",
      links: [
        { name: "React vs Svelte", url: u(["react", "svelte5"], locale) },
        { name: "React vs Solid", url: u(["react", "solid"], locale) },
        { name: "Vue vs Svelte", url: u(["vue3", "svelte5"], locale) },
        { name: "Vue vs Solid", url: u(["vue3", "solid"], locale) },
        { name: "Angular vs Svelte", url: u(["angularRenaissance", "svelte5"], locale) },
        { name: "Angular vs Solid", url: u(["angularRenaissance", "solid"], locale) },
      ],
    },
    {
      title: "Comparing Legacy version & Current Version",
      links: [
        { name: "Svelte 4 vs Svelte 5", url: u(["svelte4", "svelte5"], locale) },
        { name: "Vue 2 vs Vue 3", url: u(["vue2", "vue3"], locale) },
        {
          name: "Angular vs Angular Renaissance",
          url: u(["angular", "angularRenaissance"], locale),
        },
        { name: "Aurelia 1 vs Aurelia 2", url: u(["aurelia1", "aurelia2"], locale) },
      ],
    },
    {
      title: "Comparing Current Version & Upcoming Version",
      links: [
        { name: "Ember Octane vs Ember Polaris", url: u(["emberOctane", "emberPolaris"], locale) },
      ],
    },
  ];
}
