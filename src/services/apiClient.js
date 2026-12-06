// src/services/apiClient.js
import axios from "axios";

// A future auth provider can supply an async token getter, such as Firebase getIdToken.
// বাংলা: এই client সব API request-এ token ও error handling যোগ করবে।
let tokenProvider = () => null;

export function setAccessTokenProvider(getToken) {
  tokenProvider = getToken ?? (() => null);
}

const apiClient = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL, timeout: 15000 });

apiClient.interceptors.request.use(async (config) => {
  const token = await tokenProvider();
  if (token) config.headers.set("Authorization", "Bearer " + token);
  return config;
});

apiClient.interceptors.response.use((response) => response, (cause) => {
  const payload = cause.response?.data?.error;
  const error = new Error(payload?.message || cause.message || "The request failed.", { cause });
  error.status = cause.response?.status;
  error.code = payload?.code || cause.code || "REQUEST_FAILED";
  error.details = payload?.details;
  return Promise.reject(error);
});

export default apiClient;
