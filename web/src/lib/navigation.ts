export interface NavItem {
  label: string;
  href: string;
  // Pages that live under this menu item without having their own (e.g. Beleidsplan under ANBI)
  childPaths?: string[];
}

// "/over-ons" and "/over-ons/" are the same page
const withTrailingSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function getAriaCurrent(currentPath: string, item: NavItem): 'page' | 'true' | undefined {
  const path = withTrailingSlash(currentPath);
  if (path === withTrailingSlash(item.href)) return 'page';
  if (item.childPaths?.some((child) => withTrailingSlash(child) === path)) return 'true';
  return undefined;
}
