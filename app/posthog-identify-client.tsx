"use client";

import { usePostHog } from "posthog-js/react";
import { useEffect } from "react";

interface Props {
  userId: string;
  email?: string;
}

export function PostHogIdentifyClient({ userId, email }: Props) {
  const posthog = usePostHog();

  useEffect(() => {
    if (posthog && userId) {
      posthog.identify(userId, email ? { email } : undefined);
    }
  }, [posthog, userId, email]);

  return null;
}
