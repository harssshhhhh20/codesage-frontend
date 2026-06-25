import { useEffect, useState } from "react";
import { getRepositorySummary } from "../services/analyticsService";
import type { Analytics } from "../types/Analytics";

export function useRepositorySummary(
  repositoryId: number
) {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSummary() {
      try {
        const response =
          await getRepositorySummary(repositoryId);

        setData(response);
      } catch (err) {
        console.error(err);

        setError(
          "Failed to load repository summary"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, [repositoryId]);

  return {
    data,
    loading,
    error,
  };
}