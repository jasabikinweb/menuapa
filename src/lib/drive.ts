import { SignJWT, importPKCS8 } from "jose";

interface DriveConfig {
  clientEmail: string;
  privateKey: string;
  folderId: string;
}

function getDriveConfig(): DriveConfig | null {
  const clientEmail = process.env.GOOGLE_DRIVE_CLIENT_EMAIL;
  const rawKey = process.env.GOOGLE_DRIVE_PRIVATE_KEY;
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  if (!clientEmail || !rawKey || !folderId) return null;
  return {
    clientEmail,
    privateKey: rawKey.replace(/\\n/g, "\n"),
    folderId,
  };
}

export function isDriveConfigured(): boolean {
  return getDriveConfig() !== null;
}

async function getGoogleAccessToken(config: DriveConfig): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const key = await importPKCS8(config.privateKey, "RS256");

  const assertion = await new SignJWT({
    scope: "https://www.googleapis.com/auth/drive.file",
  })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(config.clientEmail)
    .setSubject(config.clientEmail)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gagal autentikasi Google Drive: ${text}`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function uploadImageToDrive(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<string> {
  const config = getDriveConfig();
  if (!config) {
    throw new Error(
      "Google Drive belum dikonfigurasi (GOOGLE_DRIVE_CLIENT_EMAIL / PRIVATE_KEY / FOLDER_ID)."
    );
  }

  const accessToken = await getGoogleAccessToken(config);
  const boundary = `menuapa_boundary_${Date.now()}`;
  const metadata = JSON.stringify({
    name: fileName,
    parents: [config.folderId],
  });

  const head = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`,
    "utf-8"
  );
  const tail = Buffer.from(`\r\n--${boundary}--`, "utf-8");
  const body = Buffer.concat([head, fileBuffer, tail]);

  const uploadRes = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );

  if (!uploadRes.ok) {
    const errText = await uploadRes.text();
    throw new Error(`Gagal upload gambar ke Google Drive: ${errText}`);
  }

  const uploaded = (await uploadRes.json()) as { id: string };
  return uploaded.id;
}

export async function downloadImageFromDrive(
  fileId: string
): Promise<{ buffer: ArrayBuffer; contentType: string }> {
  const config = getDriveConfig();
  if (!config) {
    throw new Error("Google Drive belum dikonfigurasi.");
  }

  const accessToken = await getGoogleAccessToken(config);
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    throw new Error("Gambar tidak ditemukan di Google Drive.");
  }

  const contentType = res.headers.get("content-type") || "image/jpeg";
  const buffer = await res.arrayBuffer();
  return { buffer, contentType };
}
