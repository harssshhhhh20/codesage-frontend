export interface ReviewComment {
  severity: string;
  fileName: string;
  lineNumber: number;
  comment: string;
}

export interface ReviewDetails {
  id: number;
  qualityScore: number;
  status: string;
  summary: string;
  repositoryName: string;
  cacheHit: boolean;
  responseTimeMs: number;
  modelName: string;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  comments: ReviewComment[];
}