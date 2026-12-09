import { redirect } from "next/navigation";
import { getSession, type Session } from "./auth";

export async function requireSession(roles?: string[]): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (roles && !roles.includes(session.role)) redirect("/admin");
  return session;
}
