"use client";

import { signOut } from "@/actions/auth";
import { usePostHog } from "posthog-js/react";

export function LogoutButton() {
  const posthog = usePostHog();

  async function handleSignOut() {
    posthog?.reset();
    await signOut();
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-sm font-medium text-text-dark hover:text-accent transition-colors cursor-pointer"
    >
      Sign out
    </button>
  );
}
