import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Cancella il cookie di sessione e rimanda alla pagina di login.
// POST (dal tasto "Esci" nel pannello) e GET (link diretto) fanno la stessa cosa.
function clearSessionAndRedirect(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/admin/login", req.url), 303);
  res.cookies.set("aa_session", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}

export async function POST(req: NextRequest) {
  return clearSessionAndRedirect(req);
}

export async function GET(req: NextRequest) {
  return clearSessionAndRedirect(req);
}
