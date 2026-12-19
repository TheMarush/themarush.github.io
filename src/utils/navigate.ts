/*
 * Page URLs end in a slash: GitHub Pages serves /projects/ directly but answers /projects with a redirect.
 * Leaves the root, external URLs and file paths (anything with an extension) unchanged.
 */
export function withSlash(path: string): string {
  const [, pathname, rest] = path.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  if (!pathname.startsWith("/") || pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname)) return path;
  return `${pathname}/${rest}`;
}

/* The window keeps its scroll position when the page content is swapped, so reset it on every route change */
export function navigate(path: string) {
  history.pushState({}, "", withSlash(path));
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

let pendingAnchor: string | null = null;

/* Pages load on demand, so the target page picks the anchor up with takePendingAnchor() once it has rendered */
export function navigateWithAnchor(path: string, anchor: string) {
  pendingAnchor = anchor;
  navigate(path);
}

export function takePendingAnchor(): string | null {
  const anchor = pendingAnchor;
  pendingAnchor = null;
  return anchor;
}
