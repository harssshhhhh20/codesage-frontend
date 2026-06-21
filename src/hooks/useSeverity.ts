import { useEffect, useState } from "react";
import { getSeverityDistribution } from "../services/analyticsService";
import type { SeverityData } from "../types/Severity";

export function useSeverity() {

  const [data, setData] = useState<SeverityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchSeverity() {

      try {
        const response = await getSeverityDistribution();
        setData(response);
      } catch (err) {
        setError("Failed to load severity distribution");
      } finally {
        setLoading(false);
      }

    }

    fetchSeverity();

  }, []);

  return {
    data,
    loading,
    error
  };

}