import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = `postgresql://${process.env.PGUSER}:${process.env.PGPASSWORD}@${process.env.PGHOST}:${process.env.PGPORT}/${process.env.PGDATABASE}`;

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({
  adapter,
  log: ['error'],
});

export async function connectPrismaWithRetry(retries = 12, delayMs = 5000): Promise<void> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await prisma.$connect();
      console.log(`Prisma connected to ${process.env.PGDATABASE}`);
      return;
    } catch (error: any) {
      console.error(`DB connection attempt ${attempt}/${retries} failed:`, error.message);
      if (attempt === retries) {
        console.warn("Continuing without Prisma connection (graceful mode)");
        return;
      }
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
}
