import { describe, it, expect } from "vitest";
import { parseRuntimeMinutes, toNumberOrNull } from "../utils/metrics";

describe("parseRuntimeMinutes", () => {
  it("parses '136 min' -> 136", () => {
    expect(parseRuntimeMinutes("136 min")).toBe(136);
  });

  it("returns null for N/A", () => {
    expect(parseRuntimeMinutes("N/A")).toBeNull();
  });

  it("returns null for missing", () => {
    expect(parseRuntimeMinutes(undefined)).toBeNull();
  });
});

describe("toNumberOrNull", () => {
  it("returns null for N/A", () => {
    expect(toNumberOrNull("N/A")).toBeNull();
  });

  it("returns 8 for '8'", () => {
    expect(toNumberOrNull("8")).toBe(8);
  });
});

