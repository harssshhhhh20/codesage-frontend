import api from "./api";
import type { Review } from "../types/Review";
import type { ReviewDetails } from "../types/ReviewDetails";

export async function getReviews(): Promise<Review[]> {

  const response = await api.get<Review[]>(
    "/reviews"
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