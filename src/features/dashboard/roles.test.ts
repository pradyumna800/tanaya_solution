import { describe, expect, it } from "@jest/globals";
import { isRole, roles } from "./roles";

describe("workspace roles", () => {
  it("accepts each supported role", () => {
    Object.keys(roles).forEach((role) => expect(isRole(role)).toBe(true));
  });
  it("rejects unknown and inherited names", () => {
    expect(isRole("unknown")).toBe(false);
    expect(isRole("toString")).toBe(false);
  });
});
