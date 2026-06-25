"use client";

import { usePostHog } from "posthog-js/react";

type TrackEventHooks = {
  jobSearchStarted: (userId: string, jobTitle: string, location: string) => void;
  jobFound: (userId: string, source: string, matchScore: number) => void;
  profileCompleted: (userId: string) => void;
  companyResearched: (userId: string, jobId: string, company: string) => void;
};

export function useTrackEvent(): TrackEventHooks {
  const posthog = usePostHog();

  return {
    jobSearchStarted: (userId, jobTitle, location) =>
      posthog?.capture("job_search_started", { userId, jobTitle, location }),

    jobFound: (userId, source, matchScore) =>
      posthog?.capture("job_found", { userId, source, matchScore }),

    profileCompleted: (userId) =>
      posthog?.capture("profile_completed", { userId }),

    companyResearched: (userId, jobId, company) =>
      posthog?.capture("company_researched", { userId, jobId, company }),
  };
}
