const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  if (!value) return fallback;
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`Invalid PORT value: ${value}`);
  }
  return parsed;
};

const parseOrigins = (value: string | undefined): string[] => {
  if (!value) {
    return [
      "http://localhost:3011",
      "http://localhost:3000",
      "http://localhost",
      "http://localhost:80",
      "https://localhost:1443",
      "https://127.0.0.1:1443",
      "https://analytics.localhost:2443",
    ];
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  PORT: parsePort(process.env.PORT, 3010),
  HOST: process.env.HOST ?? "0.0.0.0",
  NODE_ENV: process.env.NODE_ENV ?? "development",
  ALLOWED_ORIGINS: parseOrigins(process.env.ALLOWED_ORIGINS),
} as const;
