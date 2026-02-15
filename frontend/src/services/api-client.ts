"use server";

import axios, { AxiosError, AxiosInstance, CreateAxiosDefaults } from "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    authRequired?: boolean;
  }
}

type Fetcher = AxiosInstance & {
  setBearerToken: (accessToken: string) => void;
};

const createHttpClient = (config: CreateAxiosDefaults): Fetcher => {
  const client = axios.create(config) as Fetcher;

  client.defaults.headers["Origin"] = process.env.NEXT_PUBLIC_FRONTEND_URL!;

  client.interceptors.request.use(
    (request) => {
      if (request.authRequired) {
        request.headers.Authorization = `Bearer ${getAuthTokens().accessToken}`;
      }

      if (request.headers["Content-Type"] === "multipart/form-data") {
        return request;
      }

      if (request.data) {
        request.data = snakecaseKeys(request.data, { deep: true });
      }

      if (request.params) {
        const excludeKeys = Object.keys(request.params).filter((key) =>
          key.includes("__"),
        );

        request.params = snakecaseKeys(request.params, {
          deep: true,
          exclude: excludeKeys,
        });
      }

      return request;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  client.interceptors.response.use(
    (response) => {
      if (response.data && typeof response.data === "object") {
        response.data = camelcaseKeys(response.data, { deep: true });
      }
      return response;
    },

    async (error: AxiosError) => {
      const originalRequest = error.config;

      if (
        !(
          error.response?.status === 401 &&
          originalRequest &&
          "_retry" in originalRequest
        )
      ) {
        return;
      }

      try {
        const { refreshToken } = getAuthTokens();
        const newAccessToken = await refreshAuthTokens(refreshToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return client(originalRequest);
      } catch {
        return Promise.reject(error);
      }
    },
  );

  return client;
};

export const fetcher = createHttpClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL!,
});
