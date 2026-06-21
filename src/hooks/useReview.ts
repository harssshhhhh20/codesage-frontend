import { useEffect, useState } from "react";
import type { ReviewDetails } from "../types/ReviewDetails";
import { getReview } from "../services/reviewService";

export function useReview(id: number) {
  const [data, setData] = useState<ReviewDetails | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReview() {
      try {
        const response = await getReview(id);

        setData(response);
      } catch (err) {
        console.error(err);

        setError("Failed to load review");
      } finally {
        setLoading(false);
      }
    }

    fetchReview();
  }, [id]);

  return {
    data,
    loading,
    error,
  };
}
