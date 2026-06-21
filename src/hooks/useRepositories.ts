import { useEffect, useState } from "react";
import { getRepositories } from "../services/repositoryService";
import type { Repository } from "../types/Repository";

export function useRepositories(refreshKey = 0) {
  const [data, setData] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRepositories() {
      try {
        const response = await getRepositories();

        setData(response);
      } catch (err) {
        console.error(err);
        setError("Failed to load repositories");
      } finally {
        setLoading(false);
      }
    }

    fetchRepositories();
  }, [refreshKey]);

  return {
    data,
    loading,
    error,
  };
}
