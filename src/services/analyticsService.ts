import type { Analytics } from "../types/Analytics";
import type { SeverityData } from "../types/Severity";
import type { TopProblemFile } from "../types/TopProblemFiles";
import api from "./api";

export async function getSeverityDistribution(): Promise<SeverityData> {
  const response = await api.get<SeverityData>("/analytics/severity");
  return response.data;
}

export async function getTopProblemFiles(): Promise<TopProblemFile[]> {
  const response = await api.get<TopProblemFile[]>(
    "/analytics/top-files"
  );

  return response.data;
}

export async function getTopProblemFilesByRepository(
  repositoryId: number
): Promise<TopProblemFile[]> {

  const response = await api.get<TopProblemFile[]>(
    `/analytics/repositories/${repositoryId}/top-files`
  );

  return response.data;
}
export async function getRepositorySummary(
  repositoryId: number
): Promise<Analytics> {

  const response = await api.get<Analytics>(
    `/analytics/repositories/${repositoryId}/summary`
  );

  return response.data;
}