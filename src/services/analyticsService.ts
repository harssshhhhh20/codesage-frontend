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