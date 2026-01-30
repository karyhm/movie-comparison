import request from "supertest";
import { jest } from "@jest/globals";

const searchServiceMock = {
    getMovieById: jest.fn<() => Promise<any>>(),
    getOmdbMetadataByImdbId: jest.fn<() => Promise<any>>(),
    getMovieBySearch: jest.fn<() => Promise<any>>(),
};

await jest.unstable_mockModule("../src/services/searchService.ts", () => searchServiceMock);

const app = (await import("../src/app.ts")).default;
describe("Search Controller", () => {
    describe("GET /api/search", () => {
        it("returns 400 when s is missing", async () => {
            const res = await request(app.callback()).get("/api/search");

            expect(res.status).toBe(400);
            expect(res.body).toHaveProperty("error");
            expect(res.body.error.code).toBe("VALIDATION_ERROR");
        });

        it("returns 200 with results", async () => {
            searchServiceMock.getMovieBySearch.mockResolvedValueOnce({
                Search: [{ imdbID: "tt0133093", Title: "The Matrix" }],
                totalResults: "1",
                Response: "True",
            });

            const res = await request(app.callback()).get("/api/search?s=matrix");

            expect(res.status).toBe(200);
            expect(res.body.Search[0].imdbID).toBe("tt0133093");
        });

        it("returns 400 when y is invalid", async () => {
            const res = await request(app.callback()).get("/api/search?s=batman&y=20");

            expect(res.status).toBe(400);
            expect(res.body.error.code).toBe("VALIDATION_ERROR");
        });

        it("returns 400 when page is invalid", async () => {
            const res = await request(app.callback()).get("/api/search?s=batman&page=0");

            expect(res.status).toBe(400);
            expect(res.body.error.code).toBe("VALIDATION_ERROR");
        });
    });

    describe("GET /api/movie/:imdbId", () => {
        it("returns 400 for invalid imdbId format", async () => {
            const res = await request(app.callback()).get("/api/movie/123");

            expect(res.status).toBe(400);
            expect(res.body).toHaveProperty("error");
            expect(res.body.error.code).toBe("VALIDATION_ERROR");
        });

        it("returns 200 with movie details", async () => {
            searchServiceMock.getMovieById.mockResolvedValueOnce({
                imdbID: "tt0133093",
                Title: "The Matrix",
            });

            const res = await request(app.callback()).get("/api/movie/tt0133093");

            expect(res.status).toBe(200);
            expect(res.body.imdbID).toBe("tt0133093");
        });
    });
});
