import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureSchema, getSql } from "@/lib/db";
import { createSessionToken, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { username?: string; password?: string };
    const username = (body.username || "").trim();
    const password = body.password || "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username dan password wajib diisi." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT id, username, passwordhash, avatarfileid, theme
      FROM users
      WHERE LOWER(username) = LOWER(${username})
      LIMIT 1
    `;

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Username atau password tidak sesuai." },
        { status: 401 }
      );
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, String(user.passwordhash));
    if (!match) {
      return NextResponse.json(
        { error: "Username atau password tidak sesuai." },
        { status: 401 }
      );
    }

    const sessionUser = {
      id: Number(user.id),
      username: String(user.username),
      avatarFileId: user.avatarfileid ? String(user.avatarfileid) : null,
      theme: (user.theme === "dark" ? "dark" : "light") as "light" | "dark",
    };
    const token = await createSessionToken(sessionUser);
    await setSessionCookie(token);

    return NextResponse.json({ user: sessionUser });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal masuk ke akun.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
