/** Supply requests belong to the Supply dashboard, never Facilities planning. */
export function facilityPlanningItems<T extends { source: string }>(items: T[]): T[] {
  return items.filter(item => item.source === "facility" || item.source === "ops_task");
}