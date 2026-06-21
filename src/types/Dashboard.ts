export interface DashboardStats {
  totalReviews: number;
  totalIssues: number;
  totalRepositories: number;
  averageScore: number;
}

export interface DashboardActivity {
  month: string;
  reviews: number;
}

export interface DashboardData {
  totalReviews: number;
  totalRepositories: number;
  cacheHits: number;
  averageResponseTime: number;
  aiCallsSaved: number;
  cacheHitRate: number;
}