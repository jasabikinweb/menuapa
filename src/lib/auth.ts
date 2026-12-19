import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { UserSession } from "@/types/menuapa";

const COOKIE_NAME = "menuapa_session";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET || "menuapa-dev-secret-change-in-production-32chars";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: UserSession): Promise<string> {
  return new SignJWT({
    sub: String(user.id),
    username: user.username,
    avatarFileId: user.avatarFileId,
    theme: user.theme,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("365d")
    .sign(getSecretKey());
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_YEAR_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Verifies the signed JWT cookie locally (<1ms, zero database round-trips).
 */
export async function getCurrentUser(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSecretKey());
    const userId = Number(payload.sub);
    const username = typeof payload.username === "string" ? payload.username : "";
    if (!userId || Number.isNaN(userId) || !username) return null;

    return {
      id: userId,
      username,
      avatarFileId: typeof payload.avatarFileId === "string" ? payload.avatarFileId : null,
      theme: payload.theme === "dark" ? "dark" : "light",
    };
  } catch {
    return null;
  }
}
