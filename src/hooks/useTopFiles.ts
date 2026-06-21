import { useEffect, useState } from "react";
import { getTopProblemFiles } from "../services/analyticsService";
import type { TopProblemFile } from "../types/TopProblemFiles";

export function useTopFiles() {

  const [data, setData] = useState<TopProblemFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTopFiles() {
      try {
        const response = await getTopProblemFiles();
        setData(response);

      } catch (err) {

        console.error(err);
        setError("Failed to load top files");

      } finally {

        setLoading(false);

      }

    }
    fetchTopFiles();
  }, []);
  return {
    data,
    loading,
    error,
  };

}