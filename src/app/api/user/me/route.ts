import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSessionToken, getCurrentUser, setSessionCookie } from "@/lib/auth";
import { getSql } from "@/lib/db";
import { isDriveConfigured } from "@/lib/drive";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const sql = getSql();
  const [cookedCountRow, recipeCountRow] = await Promise.all([
    sql`SELECT COUNT(*)::int AS total FROM history WHERE userid = ${user.id}`,
    sql`SELECT COUNT(*)::int AS total FROM recipes WHERE userid = ${user.id}`,
  ]);

  return NextResponse.json({
    user,
    stats: {
      totalCooked: Number(cookedCountRow[0]?.total ?? 0),
      totalRecipes: Number(recipeCountRow[0]?.total ?? 0),
    },
    driveConfigured: isDriveConfigured(),
  });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const body = (await request.json()) as {
    theme?: "light" | "dark";
    currentPassword?: string;
    newPassword?: string;
  };

  const sql = getSql();

  if (body.theme === "light" || body.theme === "dark") {
    await sql`UPDATE users SET theme = ${body.theme} WHERE id = ${user.id}`;
    const token = await createSessionToken({ ...user, theme: body.theme });
    await setSessionCookie(token);
    return NextResponse.json({ ok: true, theme: body.theme });
  }

  if (body.newPassword) {
    if (body.newPassword.length < 5) {
      return NextResponse.json({ error: "Password baru minimal 5 karakter." }, { status: 400 });
    }
    const rows = await sql`SELECT passwordhash FROM users WHERE id = ${user.id} LIMIT 1`;
    const valid = await bcrypt.compare(body.currentPassword || "", String(rows[0]?.passwordhash || ""));
    if (!valid) {
      return NextResponse.json({ error: "Password lama tidak sesuai." }, { status: 400 });
    }
    const nextHash = await bcrypt.hash(body.newPassword, 10);
    await sql`UPDATE users SET passwordhash = ${nextHash} WHERE id = ${user.id}`;
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Tidak ada perubahan yang dikirim." }, { status: 400 });
}
