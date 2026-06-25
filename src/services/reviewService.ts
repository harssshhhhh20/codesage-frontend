import api from "./api";
import type{ Review } from "../types/Review";
import type { ReviewDetails } from "../types/ReviewDetails";
import type{ ReviewHistory } from "../types/ReviewHistory";

export async function getReviews(): Promise<Review[]> {

  const response = await api.get<Review[]>(
    "/reviews"
  );

  return response.data;
}
export async function getReviewsByRepository(
  repositoryId: number
): Promise<Review[]> {

  const response = await api.get<Review[]>(
    `/reviews/repositories/${repositoryId}`
  );

  return response.data;
}
export async function getReview(
  id: number
): Promise<ReviewDetails> {

  const response =
    await api.get<ReviewDetails>(
      `/reviews/${id}`
    );

  return response.data;

}

export async function getReviewHistory(
  pullRequestId: number
): Promise<ReviewHistory[]> {

  const response =
    await api.get<ReviewHistory[]>(
      `/reviews/pull-requests/${pullRequestId}/reviews`
    );

  return response.data;
}
