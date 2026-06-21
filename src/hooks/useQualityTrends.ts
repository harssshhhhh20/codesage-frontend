import { useEffect, useState } from "react";
import { getQualityTrend } from "../services/dashboardService";
import type { AnalyticsHistory } from "../types/AnalyticsHistory";

export function useQualityTrends(repositoryId: number) {

  const [data, setData] = useState<AnalyticsHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchQualityTrend() {

      try {

        const response = await getQualityTrend(repositoryId);

        setData(response);

      } catch (err) {

        console.error(err);
        setError("Failed to load quality trend");

      } finally {

        setLoading(false);

      }

    }

    fetchQualityTrend();

  }, [repositoryId]);

  return {
    data,
    loading,
    error,
  };
}