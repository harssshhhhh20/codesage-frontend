import type { AnalyticsHistory } from "../types/AnalyticsHistory";
import type { Activity } from "../types/Activity";
import { formatDistanceToNow } from "date-fns";

export function buildActivities(history: AnalyticsHistory[]): Activity[] {
  return history
    .slice()
    .reverse()
    .slice(0, 4)
    .map((item) => ({
      title: item.cacheHit
        ? `Review #${item.reviewId} loaded from cache`
        : `Review #${item.reviewId} completed`,

      time: formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }),
    }));
}
