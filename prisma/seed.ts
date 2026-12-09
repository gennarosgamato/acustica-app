import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Credenziali SOLO per il primo accesso in sviluppo / demo.
// Cambiarle subito in produzione e non committare mai password reali.
const SEED_USERS = [
  { name: "Amministratore", email: "admin@acustica.local", password: "admin123", role: "AMMINISTRATORE" as const },
  { name: "Redattore", email: "redazione@acustica.local", password: "redazione123", role: "REDATTORE" as const },
  { name: "Commerciale", email: "commerciale@acustica.local", password: "commerciale123", role: "COMMERCIALE" as const },
];

async function main() {
  for (const u of SEED_USERS) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        name: u.name,
        email: u.email,
        password: await bcrypt.hash(u.password, 10),
        role: u.role,
      },
    });
  }
  await prisma.businessSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });
  const cats = [
    { name: "Guide", slug: "guide" },
    { name: "Riverbero", slug: "riverbero" },
    { name: "Ristoranti", slug: "ristoranti" },
  ];
  for (const c of cats) {
    await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }
  console.log("Seed completato. Utenti demo (cambiare le password in produzione):");
  for (const u of SEED_USERS) console.log(` - ${u.role}: ${u.email} / ${u.password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
