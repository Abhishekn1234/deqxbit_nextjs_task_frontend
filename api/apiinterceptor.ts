import { ApiResponse } from "@/entities/interceptorapiresponse";
import { baseUrl } from "./api";
import { useAuthStore } from "@/core/authstore";
import { RefreshTokenResponse } from "@/entities/refreshtokenresponse";

export const apiClient = async <T>(
  endpoint: string,
  options: RequestInit = {},
  retry = true
): Promise<ApiResponse<T>> => {
  const { accessToken, refreshToken, user, setAuth } = useAuthStore.getState();

  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  let response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && retry && refreshToken) {
    const refreshResponse = await fetch(`${baseUrl}/users/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refreshToken,
      }),
    });

    if (!refreshResponse.ok) {
      throw new Error("Unable to refresh access token");
    }

    const refreshData: ApiResponse<RefreshTokenResponse> = await refreshResponse.json();
    const newAccessToken = refreshData.data.accessToken;

    if (!newAccessToken) {
      throw new Error("Access token was not returned");
    }

    if (user && refreshToken) {
      setAuth(user, newAccessToken, refreshToken);
    }

    const retryHeaders = new Headers(options.headers);
    retryHeaders.set("Content-Type", "application/json");
    retryHeaders.set("Authorization", `Bearer ${newAccessToken}`);

    response = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers: retryHeaders,
    });
  }

  const data: ApiResponse<T> = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};