<script lang="ts">
  import { sections, snippets } from "$generated/tree.js";
  import { onMount } from "svelte";
  import throttle from "just-throttle";
  import { page } from "$app/state";
  import { isValidLocale, type Locale } from "$lib/i18n";

  const locale: Locale = $derived(isValidLocale(page.params.lang) ? page.params.lang : "en");

  let largestVisibleSnippetId: string = $state("");
  let isOpen = $state(false);

  function getLargestElement(elements: NodeListOf<Element>): Element | null {
    let largestArea = 0;
    let largestElement: Element | null = null;
    let firstFullyVisibleElement: Element | null = null;

    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      const visibleWidth = Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0);
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);

      if (visibleWidth > 0 && visibleHeight > 0) {
        const area = visibleWidth * visibleHeight;

        // Check if element is fully visible
        const isFullyVisible =
          rect.top >= 0 &&
          rect.left >= 0 &&
          rect.bottom <= window.innerHeight &&
          rect.right <= window.innerWidth;

        // Prioritize first fully visible element
        if (isFullyVisible && !firstFullyVisibleElement) {
          firstFullyVisibleElement = element;
        }

        // Track largest element as fallback
        if (area > largestArea) {
          largestArea = area;
          largestElement = element;
        }
      }
    }

    // Return first fully visible element if found, otherwise largest element
    return firstFullyVisibleElement || largestElement;
  }

  function scrollToElement(elementId: string) {
    const target = document.getElementById(elementId);
    if (target) {
      // Update URL hash
      window.history.pushState(null, "", `#${elementId}`);
      // Scroll to target
      target.scrollIntoView({ block: "start" });
    }
    // Close mobile nav after clicking a link
    isOpen = false;
  }

  function toggleNav() {
    isOpen = !isOpen;
  }

  onMount(function listenLargestSnippetOnScroll() {
    function onScroll() {
      const snippetEls = document.querySelectorAll("[data-snippet-id]");

      // At the very top, the first snippet is always the active one — nothing
      // sits above it, so don't let the area heuristic pick a later snippet.
      if (window.scrollY <= 0) {
        largestVisibleSnippetId = snippetEls[0]?.getAttribute("data-snippet-id") ?? "";
        return;
      }

      const largestSnippet = getLargestElement(snippetEls);
      if (largestSnippet) {
        largestVisibleSnippetId = largestSnippet.getAttribute("data-snippet-id") ?? "";
      } else {
        largestVisibleSnippetId = "";
      }
    }

    const throttleOnScroll = throttle(onScroll, 100);

    document.addEventListener("scroll", throttleOnScroll, { passive: true });

    // Seed the active snippet on load so the first one is highlighted before any
    // scroll happens (the scroll event would otherwise never fire at the top).
    onScroll();

    return () => {
      document.removeEventListener("scroll", throttleOnScroll);
    };
  });
</script>

<!-- Mobile toggle button -->
<button
  class="lg:hidden fixed bottom-4 left-4 z-50 bg-gray-800 border border-gray-600 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-gray-700 transition-colors"
  onclick={toggleNav}
  aria-label={isOpen ? "Close navigation" : "Open navigation"}
>
  <span class="iconify {isOpen ? 'ph--x' : 'ph--list'} size-5 text-white" aria-hidden="true"></span>
</button>

<!-- Backdrop for mobile -->
{#if isOpen}
  <button
    class="lg:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
    onclick={() => (isOpen = false)}
    aria-label="Close navigation"
  ></button>
{/if}

<aside
  class={[
    "fixed lg:sticky lg:top-0 inset-y-0 left-0 z-40 w-[240px] shrink-0 overflow-y-auto border-r border-gray-700 transition-transform duration-300 lg:translate-x-0 lg:block max-h-screen",
    isOpen ? "translate-x-0" : "-translate-x-full",
  ]}
>
  <nav class="w-full text-base py-2 pl-4 pb-20">
    <ul class="space-y-6">
      {#each sections as section (section.sectionId)}
        <li>
          <button
            class={[
              "inline-block w-full py-1.5 px-4 text-white font-semibold opacity-90 hover:opacity-100 hover:bg-gray-800 rounded transition-opacity text-left",
              {
                "bg-gray-800":
                  largestVisibleSnippetId && largestVisibleSnippetId.startsWith(section.sectionId),
              },
            ]}
            onclick={() => scrollToElement(section.sectionId)}
          >
            {locale === "zh" ? section.titleZh : section.title}
          </button>
          <ul>
            {#each snippets.filter((s: any) => s.sectionId === section.sectionId) as snippet (snippet.snippetId)}
              {@const snippetPathId = section.sectionId + "." + snippet.snippetId}
              <li>
                <button
                  class={[
                    "inline-block w-full py-1.5 px-4 text-white font-medium hover:bg-gray-800 rounded hover:opacity-100 transition-opacity text-left",
                    snippetPathId === largestVisibleSnippetId
                      ? "bg-gray-800 opacity-70"
                      : "opacity-50",
                  ]}
                  onclick={() => scrollToElement(snippetPathId)}
                >
                  {locale === "zh" ? snippet.titleZh : snippet.title}
                </button>
              </li>
            {/each}
          </ul>
        </li>
      {/each}
    </ul>
  </nav>
</aside>
