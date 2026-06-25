import axios from "axios";
import type{
    AuthResponse,
    LoginRequest,
    RegisterRequest
} from "../types/Auth";

const API_BASE_URL = "http://localhost:8080/api/auth";

export const login = async (
    request: LoginRequest
): Promise<AuthResponse> => {

    const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/login`,
        request
    );

    return response.data;
};

export const register = async (
    request: RegisterRequest
): Promise<AuthResponse> => {

    const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/register`,
        request
    );

    return response.data;
};