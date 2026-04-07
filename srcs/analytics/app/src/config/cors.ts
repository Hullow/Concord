import type { FastifyCorsOptions } from "@fastify/cors";

export const fastifyCorsOptions: FastifyCorsOptions = {
  origin: true,                    // ← Accepte toutes les origines (pour le dev)
  methods: ["GET", "POST", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
};

export const socketCorsOptions = {
  origin: true,                    // ← Accepte toutes les origines pour le WS en dev
  credentials: true,
};
