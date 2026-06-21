import { useEffect, useState } from "react";
import { getReviews } from "../services/reviewService";
import type { Review } from "../types/Review";

export function useReviews() {

  const [data, setData] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchReviews() {

      try {

        const response = await getReviews();

        setData(response);

      } catch (err) {

        console.error(err);

        setError("Failed to load reviews");

      } finally {

        setLoading(false);

      }

    }

    fetchReviews();

  }, []);

  return {
    data,
    loading,
    error,
  };

}