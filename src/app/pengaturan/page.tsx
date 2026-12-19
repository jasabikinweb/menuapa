import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { isDriveConfigured } from "@/lib/drive";
import PengaturanClient from "@/components/PengaturanClient";

export const dynamic = "force-dynamic";

export default async function PengaturanPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return <PengaturanClient user={user} driveConfigured={isDriveConfigured()} />;
}
