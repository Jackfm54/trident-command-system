/**
 * Pruebas de reparación: comprueban recursos completos, contadores reiniciados y copias de armas independientes del catálogo inicial.
 */

import { describe, expect, it } from "vitest";
import { INITIAL_WEAPONS, unitRepairState } from "./combatSystems";

describe("instructor unit repair", () => {
  it("restores a sunk unit to active with full hull, propulsion and power", () => {
    const damaged = { hull_integrity: 0, propulsion: 0, power: 10, status: "sunk" };
    expect({ ...damaged, ...unitRepairState() }).toMatchObject({
      hull_integrity: 100, propulsion: 100, power: 100, status: "active",
    });
  });
  it("replenishes all weapons and clears the reset counters", () => {
    const repaired = unitRepairState();
    expect(repaired).toMatchObject({ ammo_pct: 100, kills: 0, impacts: 0, shots: 0 });
    expect(repaired.weapons.find((w) => w.id === "nsm")?.ammo).toBe(8);
    expect(repaired.weapons.every((w) => w.ammo === w.max_ammo)).toBe(true);
    repaired.weapons[0].ammo = 0;
    expect(INITIAL_WEAPONS[0].ammo).toBe(16);
  });
});