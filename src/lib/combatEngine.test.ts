/**
 * Pruebas del daño: verifican un misil antibuque, un torpedo que hunde la unidad y la acumulación de impactos sin modificar el objeto original.
 */

import { describe, expect, it } from "vitest";
import { applyUnitImpact } from "./combatEngine";

const unit = {
  hull_integrity: 100,
  propulsion: 100,
  power: 100,
  impacts: 0,
  status: "active",
  ammo_pct: 100,
};

describe("fleet impact damage", () => {
  it("an anti-ship missile removes 30% hull and records one impact", () => {
    const result = applyUnitImpact(unit, "anti-ship-missile");
    expect(result.damage).toBe(30);
    expect(result.unit).toMatchObject({
      hull_integrity: 70,
      propulsion: 82,
      power: 85,
      impacts: 1,
      status: "active",
    });
    expect(unit.hull_integrity).toBe(100);
  });

  it("a torpedo against a unit at 20% hull sinks it", () => {
    const result = applyUnitImpact(
      { ...unit, hull_integrity: 20, propulsion: 20, power: 20 },
      "torpedo",
    );
    expect(result.damage).toBe(40);
    expect(result.unit).toMatchObject({
      hull_integrity: 0,
      propulsion: 0,
      power: 0,
      impacts: 1,
      status: "sunk",
    });
  });

  it("accumulates impacts on the latest unit state", () => {
    const first = applyUnitImpact(unit, "uav-kamikaze").unit;
    const second = applyUnitImpact(first, "uav-kamikaze");
    expect(second.unit.hull_integrity).toBe(76);
    expect(second.unit.impacts).toBe(2);
  });
});
