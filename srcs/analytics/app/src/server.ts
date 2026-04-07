import Fastify from "fastify";
import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { Server as IOServer } from "socket.io";

import { env } from "./config/env";
import { fastifyCorsOptions, socketCorsOptions } from "./config/cors";
import { healthRoutes } from "./routes/health.routes";
import { analyticsRoutes } from "./routes/analytics.routes";
import { exportRoutes } from "./routes/export.routes";

import { connectPrismaWithRetry } from "./db/prisma";
import { ensureRealtimeDbObjects } from "./db/realtime-notify";
import { startRealtime } from "./services/realtime.service";

async function main() {
  const app = Fastify({ logger: true });

  await app.register(cors, fastifyCorsOptions);
  await app.register(swagger);
  await app.register(swaggerUI, { routePrefix: "/api/docs" });

  await app.register(healthRoutes, { prefix: '/api/analytics' });
  await app.register(analyticsRoutes, { prefix: '/api/analytics' });
  await app.register(exportRoutes, { prefix: '/api/analytics' });

  app.setErrorHandler((err, req, reply) => {
    req.log.error(err);
    const status = (err as any).statusCode ?? 500;
    reply.code(status).send({
      statusCode: status,
      error: "Internal Server Error",
      message: err.message,
    });
  });

  await connectPrismaWithRetry();

  await app.ready();

  await ensureRealtimeDbObjects();

  const io = new IOServer(app.server, { cors: socketCorsOptions });

  startRealtime(io, app.log).catch((err) => {
    app.log.warn("Realtime service encountered an error (will retry internally):", err);
  });

  await app.listen({ port: env.PORT, host: env.HOST });
  app.log.info(`Analytics server running on http://${env.HOST}:${env.PORT}`);
}

main().catch((e) => {
  console.error("Fatal startup error:", e);
  console.log("Server crashed. Docker will attempt restart if configured.");
});
