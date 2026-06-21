import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboardService";
import type { DashboardData } from "../types/Dashboard";

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await getDashboard();
        setData(response);
      } catch (err) {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  return {
    data,
    loading,
    error,
  };
}