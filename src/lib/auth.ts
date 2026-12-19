import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { ensureSchema, getSql } from "./db";
import type { UserSession } from "@/types/menuapa";

const COOKIE_NAME = "menuapa_session";

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET || "menuapa-dev-secret-change-in-production-32chars";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(userId: number, username: string): Promise<string> {
  return new SignJWT({ sub: String(userId), username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecretKey());
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSecretKey());
    const userId = Number(payload.sub);
    if (!userId || Number.isNaN(userId)) return null;

    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT id, username, avatarfileid, theme
      FROM users
      WHERE id = ${userId}
      LIMIT 1
    `;
    if (rows.length === 0) return null;

    const row = rows[0];
    return {
      id: Number(row.id),
      username: String(row.username),
      avatarFileId: row.avatarfileid ? String(row.avatarfileid) : null,
      theme: row.theme === "dark" ? "dark" : "light",
    };
  } catch {
    return null;
  }
}
