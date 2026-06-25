import api from "./api";
import type { Repository } from "../types/Repository";
import type { CreateRepositoryRequest } from "../types/CodeRepositoryRequest";

export async function getRepositories(): Promise<Repository[]> {
  const response = await api.get<Repository[]>("/repositories");

  return response.data;
}

export async function createRepository(
  repository: CreateRepositoryRequest
) {
  const response = await api.post(
    "/repositories",
    repository
  );

  return response.data;
}

export const deleteRepository = async (
  repositoryId: number
): Promise<void> => {
  await api.delete(
    `/repositories/${repositoryId}`
  );
};