import request from "supertest";
import { jest } from "@jest/globals";

const comparisionServiceMock = {
    postCompareMovies: jest.fn<() => Promise<any>>(),
    getRecentComparisons: jest.fn<() => Promise<any[]>>(),
};

await jest.unstable_mockModule("../src/services/comparisionService.ts", () => comparisionServiceMock);

const app = (await import("../src/app.ts")).default;

describe("Comparisons routes", () => {
    it("POST /api/compare returns 400 for <2 items", async () => {
        const res = await request(app.callback())
            .post("/api/compare")
            .send(["tt0133093"]);

        expect(res.status).toBe(400);
    });

    it("POST /api/compare returns 200", async () => {
        comparisionServiceMock.postCompareMovies.mockResolvedValueOnce({
            id: 1,
            createdAt: new Date().toISOString(),
            items: [
                { imdbId: "tt0133093", title: "The Matrix" },
                { imdbId: "tt0234215", title: "The Matrix Reloaded" },
            ],
        });

        const res = await request(app.callback())
            .post("/api/compare")
            .send(["tt0133093", "tt0234215"]);

        expect(res.status).toBe(200);
        expect(res.body.id).toBe(1);
        expect(comparisionServiceMock.postCompareMovies).toHaveBeenCalled();
    });

    it("GET /api/comparisons/recent returns items", async () => {
        comparisionServiceMock.getRecentComparisons.mockResolvedValueOnce([
            {
                id: 1,
                createdAt: new Date().toISOString(),
                items: [
                    { imdbId: "tt0133093", title: "The Matrix" },
                    { imdbId: "tt0234215", title: "The Matrix Reloaded" },
                ],
            },
        ]);

        const res = await request(app.callback()).get("/api/comparisons/recent?limit=10");

        expect(res.status).toBe(200);
        expect(res.body[0].items).toHaveLength(2);
    });
});
