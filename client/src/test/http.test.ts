import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchJson } from "../api/http";

describe("fetchJson", () => {
    const originalFetch = globalThis.fetch;

    beforeEach(() => {
        globalThis.fetch = vi.fn();
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
        vi.restoreAllMocks();
    });

    it("returns JSON when response is ok", async () => {
        const mockRes = {
            ok: true,
            status: 200,
            headers: { get: () => "application/json" },
            json: async () => ({ hello: "world" }),
            text: async () => "",
        };
        (globalThis.fetch as any).mockResolvedValue(mockRes);

        const data = await fetchJson<{ hello: string }>("/api/test");
        expect(data.hello).toBe("world");
    });

    it("throws ApiError when response is not ok", async () => {
        const mockRes = {
            ok: false,
            status: 400,
            headers: { get: () => "application/json" },
            json: async () => ({ error: { code: "BAD_REQUEST" } }),
            text: async () => "",
        };
        (globalThis.fetch as any).mockResolvedValue(mockRes);

        await expect(fetchJson("/api/test")).rejects.toMatchObject({
            status: 400,
            body: { error: { code: "BAD_REQUEST" } },
        });
    });
});
