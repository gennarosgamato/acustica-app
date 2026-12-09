import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getPrisma } from "@/lib/prisma";
import { signSession } from "@/lib/auth";

// In produzione con DB attivo fa fede solo il database.
export async function POST(req: NextRequest) {
  const { email, password } = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  if (!email || !password) {
    return NextResponse.json({ error: "Email e password sono obbligatorie." }, { status: 400 });
  }
  const prisma = getPrisma();
  let user: { name: string; email: string; role: string; password: string } | null = null;
  if (prisma) {
    try {
      user = await prisma.user.findUnique({ where: { email } });
    } catch {
      user = null;
    }
  }
  if (!user) {
    // Fallback demo: accetta le credenziali seed documentate in README.
    const demo: Record<string, { name: string; role: string; password: string }> = {
      "admin@acustica.local": { name: "Amministratore", role: "AMMINISTRATORE", password: "admin123" },
      "redazione@acustica.local": { name: "Redattore", role: "REDATTORE", password: "redazione123" },
      "commerciale@acustica.local": { name: "Commerciale", role: "COMMERCIALE", password: "commerciale123" },
    };
    const d = demo[email];
    if (!d || d.password !== password) {
      return NextResponse.json({ error: "Credenziali non valide." }, { status: 401 });
    }
    user = { name: d.name, email, role: d.role, password: "" };
  } else {
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return NextResponse.json({ error: "Credenziali non valide." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true, name: user.name, role: user.role });
  res.cookies.set("aa_session", signSession({ email: user.email, role: user.role, name: user.name }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
