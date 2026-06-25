import { createInsforgeServer } from "@/lib/insforge-server";
import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

export async function NavbarAuth() {
  try {
    const client = await createInsforgeServer();
    const { data } = await client.auth.getCurrentUser();
    if (data?.user) {
      return <LogoutButton />;
    }
  } catch (error) {
    console.error("[NavbarAuth]", error);
  }

  return (
    <Link
      href="/login"
      className="px-4 py-2 bg-overlay text-white text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
    >
      Start for free
    </Link>
  );
}
