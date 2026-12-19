import { NextResponse } from "next/server";
import { createSessionToken, getCurrentUser, setSessionCookie } from "@/lib/auth";
import { getSql } from "@/lib/db";
import { isDriveConfigured, uploadImageToDrive } from "@/lib/drive";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  if (!isDriveConfigured()) {
    return NextResponse.json(
      {
        error:
          "Google Drive belum dikonfigurasi di environment variables (GOOGLE_DRIVE_CLIENT_EMAIL, GOOGLE_DRIVE_PRIVATE_KEY, GOOGLE_DRIVE_FOLDER_ID).",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File gambar tidak ditemukan." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "File harus berupa gambar (JPG/PNG/WebP)." }, { status: 400 });
    }

    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json({ error: "Ukuran foto maksimal 4 MB." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const ext = file.name.split(".").pop() || "jpg";
    const fileName = `menuapa-avatar-${user.username}-${Date.now()}.${ext}`;

    const fileId = await uploadImageToDrive(buffer, fileName, file.type);

    const sql = getSql();
    await sql`UPDATE users SET avatarfileid = ${fileId} WHERE id = ${user.id}`;
    const token = await createSessionToken({ ...user, avatarFileId: fileId });
    await setSessionCookie(token);

    return NextResponse.json({ avatarFileId: fileId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal upload foto profil ke Google Drive.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
