import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import MenuApaClient from "@/components/MenuApaClient";

export const dynamic = "force-dynamic";

export default async function MenuApaPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return <MenuApaClient user={user} />;
}
