import api from "./api";
import type{ DashboardData } from "../types/Dashboard";
import type { AnalyticsHistory } from "../types/AnalyticsHistory";

export const getDashboard = async (): Promise<DashboardData> => {
  const response = await api.get<DashboardData>("/dashboard");
  return response.data;
};

export const getQualityTrend = async (
  repositoryId: number
): Promise<AnalyticsHistory[]> => {

  const response = await api.get<AnalyticsHistory[]>(
    `/repositories/${repositoryId}/analytics/history`
  );

  return response.data;
};