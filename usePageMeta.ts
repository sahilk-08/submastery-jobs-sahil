import { useEffect } from "react";

/**
 * Sets the browser tab title and the description tag for the page being shown.
 * Each page calls it once, so every route has its own title.
 */
export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    if (title) document.title = title;
    if (!description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", description);
  }, [title, description]);
}
