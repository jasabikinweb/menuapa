import { NextResponse } from "next/server";
import { downloadImageFromDrive } from "@/lib/drive";

export async function GET(
  _request: Request,
  context: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await context.params;
    if (!fileId || fileId.length < 5) {
      return NextResponse.json({ error: "ID file tidak valid." }, { status: 400 });
    }

    const { buffer, contentType } = await downloadImageFromDrive(fileId);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return NextResponse.json({ error: "Gagal memuat gambar dari Google Drive." }, { status: 404 });
  }
}
