import { useEffect, useState } from "react";
import { getReviewsByRepository } from "../services/reviewService";
import type { Review } from "../types/Review";

export function useRepositoryReviews(
  repositoryId: number
): {
  data: Review[];
  loading: boolean;
  error: string;
} {
  const [data, setData] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response =
          await getReviewsByRepository(
            repositoryId
          );

        setData(response);
      } catch (err) {
        console.error(err);

        setError(
          "Failed to load repository reviews"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, [repositoryId]);

  return {
    data,
    loading,
    error,
  };
}