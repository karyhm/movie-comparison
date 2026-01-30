import request from "supertest";
import { jest } from "@jest/globals";
import { NotFoundError } from "../src/errors.ts";

const watchlistServiceMock = {
    getSingleWatchlistMovie: jest.fn<() => Promise<any>>(),
    postMoviesToWatchlist: jest.fn<() => Promise<any[]>>(),
    getWatchlistMovies: jest.fn<() => Promise<any[]>>(),
    patchWatchlistMovie: jest.fn<() => Promise<any>>(),
    deleteFromWatchlist: jest.fn(),
};

await jest.unstable_mockModule("../src/services/watchlistService.ts", () => watchlistServiceMock);

const app = (await import("../src/app.ts")).default;

describe("Watchlist routes", () => {
    it("GET /api/watchlist returns list", async () => {
        watchlistServiceMock.getWatchlistMovies.mockResolvedValueOnce(
            [{ imdbId: "tt0133093", title: "The Matrix" }],
        );
        const res = await request(app.callback()).get("/api/watchlist");

        expect(res.status).toBe(200);
        expect(res.body[0].imdbId).toBe("tt0133093");
    });

    it("POST /api/watchlist returns 400 when body is empty", async () => {
        const res = await request(app.callback())
            .post("/api/watchlist")
            .send([]);

        expect(res.status).toBe(400);
    });

    it("POST /api/watchlist returns 200 and items", async () => {
        watchlistServiceMock.postMoviesToWatchlist.mockResolvedValueOnce([
            { imdbId: "tt0133093" },
            { imdbId: "tt0234215" },
        ]);
        const res = await request(app.callback())
            .post("/api/watchlist")
            .send([
                { imdbId: "tt0133093" },
                { imdbId: "tt0234215" },
            ]);

        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
        expect(watchlistServiceMock.postMoviesToWatchlist).toHaveBeenCalled();
    });

    it("GET /api/watchlist/:imdbId returns 404 when not found", async () => {
        watchlistServiceMock.getSingleWatchlistMovie.mockRejectedValueOnce(
            new NotFoundError("Watchlist item not found")
        );
        const res = await request(app.callback()).get("/api/watchlist/tt0133093");

        expect(res.status).toBe(404);
    });

    it("PATCH /api/watchlist/:imdbId returns 400 when no fields provided", async () => {
        const res = await request(app.callback())
            .patch("/api/watchlist/tt0133093")
            .send({});

        expect(res.status).toBe(400);
    });

    it("PATCH /api/watchlist/:imdbId updates watched/myRating", async () => {
        watchlistServiceMock.patchWatchlistMovie.mockResolvedValueOnce({
            imdbId: "tt0133093",
            title: "The Matrix",
            watched: true,
            myRating: 9.5,
        });

        const res = await request(app.callback())
            .patch("/api/watchlist/tt0133093")
            .send({ watched: true, myRating: 9.5 });

        expect(res.status).toBe(200);
        expect(res.body.watched).toBe(true);
        expect(res.body.myRating).toBe(9.5);
        expect(watchlistServiceMock.patchWatchlistMovie).toHaveBeenCalled();
    });

    it("DELETE /api/watchlist/:imdbId returns 204", async () => {
        const res = await request(app.callback()).delete("/api/watchlist/tt0133093");

        expect(res.status).toBe(204);
        expect(watchlistServiceMock.deleteFromWatchlist).toHaveBeenCalled();
    });
});
