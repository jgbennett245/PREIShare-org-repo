export type NavItemConfig = {
  label: string;
  path: string;
  title: string;
};

export const dashboardNavItems: NavItemConfig[] = [
  {
    label: 'Overview',
    path: '/dashboard',
    title: 'Dashboard overview',
  },
];

export function getPageTitle(pathname: string): string {
  const exact = dashboardNavItems.find((item) => item.path === pathname);
  if (exact) return exact.title;

  // Prefer the most specific matching path (longest prefix) for nested routes later.
  const prefixMatch = [...dashboardNavItems]
    .sort((a, b) => b.path.length - a.path.length)
    .find(
      (item) =>
        item.path !== '/dashboard' && pathname.startsWith(`${item.path}/`),
    );

  return prefixMatch?.title ?? 'Dashboard';
}