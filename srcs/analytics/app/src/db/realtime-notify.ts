import { prisma } from "./prisma";

export async function ensureRealtimeDbObjects(): Promise<void> {
  try {
    await prisma.$executeRawUnsafe(`
      CREATE OR REPLACE FUNCTION notify_analytics_event()
      RETURNS trigger AS $$
      BEGIN
        PERFORM pg_notify(
          'analytics_events',
          TG_TABLE_NAME || ':' || TG_OP
        );
        RETURN NULL;
      END;
      $$ LANGUAGE plpgsql;
    `);

    const tables = ['Message', 'Request'];

    for (const table of tables) {
      try {
        await prisma.$executeRawUnsafe(`
          DROP TRIGGER IF EXISTS analytics_${table.toLowerCase()}_notify ON "${table}";
        `);

        await prisma.$executeRawUnsafe(`
          CREATE TRIGGER analytics_${table.toLowerCase()}_notify
          AFTER INSERT OR UPDATE OR DELETE ON "${table}"
          FOR EACH STATEMENT
          EXECUTE FUNCTION notify_analytics_event();
        `);
        console.log(`Trigger created for table ${table}`);
      } catch (err: any) {
        if (err.message.includes("does not exist") || err.code === '42P01') {
          console.warn(`Table "${table}" does not exist yet. Trigger will be created later.`);
        } else {
          console.error(`Failed to create trigger for ${table}:`, err.message);
        }
      }
    }

    console.log("Realtime DB objects ensured (or scheduled)");
  } catch (error) {
    console.warn("ensureRealtimeDbObjects failed (this is acceptable if DB is empty)", error);
  }
}
