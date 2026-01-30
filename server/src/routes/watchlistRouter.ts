import Router from "@koa/router";
import {
    addMoviesToWatchlist,
    removeFromWatchlist,
    singleWatchlistMovie,
    watchlistMovies,
    updateWatchlistMovie
} from "../controllers/watchlistController.ts";

const router = new Router();

router.post("/watchlist", addMoviesToWatchlist)
router.get("/watchlist", watchlistMovies)
router.get("/watchlist/:imdbId", singleWatchlistMovie)
router.patch("/watchlist/:imdbId", updateWatchlistMovie)
router.delete("/watchlist/:imdbId", removeFromWatchlist)

export default router;

