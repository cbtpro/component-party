export type Locale = "en" | "zh";

export const SUPPORTED_LOCALES: Locale[] = ["en", "zh"];

export const LOCALE_CONFIGS: Record<Locale, { lang: string; label: string; nativeLabel: string }> =
  {
    en: { lang: "en-US", label: "English", nativeLabel: "English" },
    zh: { lang: "zh-CN", label: "Chinese", nativeLabel: "中文" },
  };

export function isValidLocale(value: string | undefined): value is Locale {
  return value !== undefined && SUPPORTED_LOCALES.includes(value as Locale);
}

export function getLocaleConfig(locale: Locale) {
  return LOCALE_CONFIGS[locale];
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    "footer.description":
      "Web component JavaScript frameworks overview by their syntax and features",
    "comparison.selectFrameworks": "Select frameworks to compare",
    "comparison.hide": "Hide ${title}",
    "comparison.display": "Display ${title}",
    "comparison.showMore": "show more frameworks",
    "comparison.emptyState": "Please select a framework to view framework's snippets",
    "comparison.missingSnippet": "Missing snippet",
    "comparison.missingSnippetHelp": "Help us to improve Component Party",
    "comparison.contribute": "Contribute on Github",
    "comparison.openPlayground": "Open playground for ${title}",
    "comparison.loading": "Loading...",
    "comparison.error": "Error loading snippets. Please reload the page.",
    "editor.editOnGithub": "Edit on Github",
    "editor.copyToClipboard": "Copy to clipboard",
    "frameworkLogo.alt": "logo of ${title}",
    "github.star": "Star",
    "github.starAriaLabel": "Star ${repo} on GitHub",
    "error.pageNotFound": "Page not found",
    "error.somethingWrong": "Something went wrong",
    "error.notFoundDetail": "This page doesn't exist — but plenty of framework comparisons do.",
    "error.unexpectedError": "An unexpected error occurred.",
    "error.backToComparisons": "Back to comparisons",
    "error.popularComparisons": "Popular comparisons",
    "seo.homeTitle": "Component Party",
    "seo.homeDescription":
      "Compare JavaScript frameworks side-by-side: React, Vue, Angular, Svelte, Solid.js, and more. See syntax differences, features, and code examples for web development frameworks.",
    "seo.comparisonTitle": "${titleA} vs ${titleB} - Component Party",
    "seo.comparisonDescription":
      "Compare ${titleA} vs ${titleB} frameworks side-by-side. See syntax differences, features, and code examples for ${titleA} and ${data.titleB}.",
    "footer.mostPopular": "Most Popular Frameworks",
    "footer.popularVsRising": "Popular frameworks vs Rising frameworks",
    "footer.legacyVsCurrent": "Comparing Legacy version & Current Version",
    "footer.currentVsUpcoming": "Comparing Current Version & Upcoming Version",
    "lang.switch": "中文",
  },
  zh: {
    "footer.description": "Web 组件（Web Component）JavaScript 框架语法与特性（Features）对比",
    "comparison.selectFrameworks": "选择要对比的框架（Framework）",
    "comparison.hide": "隐藏 ${title}",
    "comparison.display": "显示 ${title}",
    "comparison.showMore": "显示更多框架",
    "comparison.emptyState": "请选择一个框架以查看代码片段（Snippet）",
    "comparison.missingSnippet": "缺少代码片段（Snippet）",
    "comparison.missingSnippetHelp": "帮助我们完善 Component Party",
    "comparison.contribute": "在 GitHub 贡献（Contribute）",
    "comparison.openPlayground": "打开 ${title} 在线演练场（Playground）",
    "comparison.loading": "加载中...",
    "comparison.error": "加载代码片段（Snippet）失败，请刷新页面。",
    "editor.editOnGithub": "在 GitHub 编辑",
    "editor.copyToClipboard": "复制到剪贴板（Clipboard）",
    "frameworkLogo.alt": "${title} 图标（Logo）",
    "github.star": "Star",
    "github.starAriaLabel": "在 GitHub 上 Star ${repo}",
    "error.pageNotFound": "页面未找到（404 Not Found）",
    "error.somethingWrong": "出错了",
    "error.notFoundDetail": "这个页面不存在——但有大量框架对比（Comparison）可以看。",
    "error.unexpectedError": "发生了意外错误。",
    "error.backToComparisons": "返回对比（Comparison）",
    "error.popularComparisons": "热门对比（Comparison）",
    "seo.homeTitle": "Component Party",
    "seo.homeDescription":
      "JavaScript 框架横向对比：React、Vue、Angular、Svelte、Solid.js 等。查看 Web 开发框架的语法（Syntax）差异、特性（Features）和代码示例。",
    "seo.comparisonTitle": "${titleA} vs ${titleB} - Component Party",
    "seo.comparisonDescription":
      "横向对比 ${titleA} 和 ${titleB} 框架。查看 ${titleA} 和 ${titleB} 的语法（Syntax）差异、特性（Features）和代码示例。",
    "footer.mostPopular": "最热门框架（Framework）",
    "footer.popularVsRising": "主流框架 vs 新锐框架",
    "footer.legacyVsCurrent": "旧版（Legacy） vs 当前版本（Current）对比",
    "footer.currentVsUpcoming": "当前版本（Current） vs 即将发布版本（Upcoming）对比",
    "lang.switch": "EN",
  },
};

export function t(key: string, locale: Locale, params?: Record<string, string>): string {
  let text = translations[locale]?.[key] ?? translations.en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`\${${k}}`, v);
    }
  }
  return text;
}
