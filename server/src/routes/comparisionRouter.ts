import Router from "@koa/router";
import { compareMovies, recentComparisons } from "../controllers/comparisionController.ts";

const router = new Router();

router.post("/compare", compareMovies);
router.get("/comparisons/recent", recentComparisons);

export default router;
