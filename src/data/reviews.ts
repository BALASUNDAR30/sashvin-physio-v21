import type { Review } from "@/lib/types";

export const REVIEW_CATEGORIES: Record<string, string> = {
  "physiotherapy": "Physiotherapy",
  "chiropractic": "Chiropractic",
  "osteopathy": "Osteopathy",
  "fdm-therapy": "FDM Therapy",
  "sports-rehabilitation": "Sports Rehabilitation",
  "general": "General Patient Experience"
};

// Verbatim Google reviews only. Keep empty until real reviews are pasted — no placeholder reviews.
export const GOOGLE_REVIEWS: Review[] = [];
