import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";

import { errorMiddleware } from "./middleware/errorMiddleware.ts"
import searchRouter from "./routes/searchRouter.ts";
import watchlistRouter from "./routes/watchlistRouter.ts";
import comparisionRouter from "./routes/comparisionRouter.ts";

function createApp() {
  const app = new Koa();
  const router = new Router({ prefix: "/api" });

  app.use(errorMiddleware);
  app.use(bodyParser());

  router.get("/health", (ctx) => {
    ctx.body = { status: 200 };
  });

  router.use(searchRouter.routes(), searchRouter.allowedMethods());
  router.use(watchlistRouter.routes(), watchlistRouter.allowedMethods());
  router.use(comparisionRouter.routes(), comparisionRouter.allowedMethods());
  app.use(router.routes());
  app.use(router.allowedMethods());

  app.on("error", (err) => {
    console.error("Unhandled error", err);
  });

  return app;
}

export default createApp();