import { describe, expect, test } from "bun:test";
import { facilityPlanningItems } from "./facilityPlanning";

describe("Facilities planning", () => {
  test("excludes kitchen and shopping requests from every planning section", () => {
    for (const planning_horizon of [null, "weekly", "long_term", "stage_1", "stage_2", "stage_3"]) {
      for (const status of ["open", "in_progress", "closed"]) {
        const items = [
          { id: "repair", source: "facility", planning_horizon, status },
          { id: "project", source: "ops_task", planning_horizon, status },
          { id: "olive-oil", source: "supply", planning_horizon, status },
          { id: "dish-soap", source: "supply", planning_horizon, status },
        ];
        expect(facilityPlanningItems(items).map(item => item.id)).toEqual(["repair", "project"]);
        expect(items).toHaveLength(4);
      }
    }
  });
});