export function toggleSavedRoute(savedRoutes, routeId) {
  const next = new Set(savedRoutes);

  if (next.has(routeId)) {
    next.delete(routeId);
  } else {
    next.add(routeId);
  }

  return next;
}
