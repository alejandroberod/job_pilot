import { createInsforgeServer } from "@/lib/insforge-server";
import { PostHogIdentifyClient } from "./posthog-identify-client";

export async function PostHogIdentify() {
  try {
    const client = await createInsforgeServer();
    const { data } = await client.auth.getCurrentUser();
    if (!data?.user) return null;
    return (
      <PostHogIdentifyClient
        userId={data.user.id}
        email={data.user.email ?? undefined}
      />
    );
  } catch (error) {
    console.error("[PostHogIdentify]", error);
    return null;
  }
}
