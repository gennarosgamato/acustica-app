import { PrismaClient } from "@prisma/client";

// Client Prisma pigro: in build o senza DATABASE_URL non deve far fallire
// la compilazione. Le route che usano il DB catturano gli errori e usano
// i dati statici di src/lib/data.ts come fallback.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getPrisma(): PrismaClient | null {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}

export async function dbOk(): Promise<boolean> {
  const prisma = getPrisma();
  if (!prisma) return false;
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
