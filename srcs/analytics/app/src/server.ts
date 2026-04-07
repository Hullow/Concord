import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { Server as IOServer } from "socket.io";

import { env } from "./config/env";
import { fastifyCorsOptions, socketCorsOptions } from "./config/cors";

import { healthRoutes } from "./routes/health.routes";
import { analyticsRoutes } from "./routes/analytics.routes";
import { exportRoutes } from "./routes/export.routes";
import { ensureRealtimeDbObjects } from "./db/realtime-notify";
import { startRealtime } from "./services/realtime.service";

const REALTIME_INIT_RETRY_MS = Number(
  process.env.REALTIME_INIT_RETRY_MS ?? 2000,
);

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function initializeRealtimeWithRetry(
  io: IOServer,
  app: FastifyInstance,
): Promise<void> {
  for (;;) {
    try {
      await ensureRealtimeDbObjects();
      app.log.info("analytics realtime DB objects ensured");

      await startRealtime(io, app.log);
      app.log.info("analytics realtime listener started");
      return;
    } catch (error) {
      app.log.error(
        { err: error, retryMs: REALTIME_INIT_RETRY_MS },
        "analytics realtime init failed, retrying",
      );
      await sleep(REALTIME_INIT_RETRY_MS);
    }
  }
}

async function main() {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, fastifyCorsOptions);

  await app.register(swagger);
  await app.register(swaggerUI, { routePrefix: "/api/docs" });
  await app.register(healthRoutes);
  await app.register(analyticsRoutes);
  await app.register(exportRoutes);

  app.setErrorHandler((err, req, reply) => {
    req.log.error(err);
    const status = (err as any).statusCode ?? 500;

    reply.code(status).send({
      statusCode: status,
      error: "Internal Server Error",
      message: err.message,
    });
  });

  await app.ready();

  await ensureRealtimeDbObjects();
  app.log.info("analytics realtime DB objects ensured");

  const io = new IOServer(app.server, {
    cors: socketCorsOptions,
  });

  await app.listen({ port: env.PORT, host: env.HOST });

  void initializeRealtimeWithRetry(io, app);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
