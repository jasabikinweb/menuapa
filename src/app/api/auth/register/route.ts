import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureSchema, getSql } from "@/lib/db";
import { createSessionToken, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { username?: string; password?: string };
    const username = (body.username || "").trim();
    const password = body.password || "";

    if (username.length < 3 || username.length > 40) {
      return NextResponse.json(
        { error: "Username harus antara 3 sampai 40 karakter." },
        { status: 400 }
      );
    }
    if (!/^[a-zA-Z0-9_.-]+$/.test(username)) {
      return NextResponse.json(
        { error: "Username hanya boleh berisi huruf, angka, titik, atau garis bawah." },
        { status: 400 }
      );
    }
    if (password.length < 5) {
      return NextResponse.json(
        { error: "Password minimal 5 karakter." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const sql = getSql();

    const existing = await sql`
      SELECT id FROM users WHERE LOWER(username) = LOWER(${username}) LIMIT 1
    `;
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Username sudah terdaftar. Silakan gunakan username lain atau masuk." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const inserted = await sql`
      INSERT INTO users (username, passwordhash, theme)
      VALUES (${username}, ${passwordHash}, 'light')
      RETURNING id, username, avatarfileid, theme
    `;

    const user = inserted[0];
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
    const message = err instanceof Error ? err.message : "Gagal mendaftar akun.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
