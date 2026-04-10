import axios from "axios";

const BASE_URL = import.meta.env.PROD
  ? "https://nexus-store-9p0x.onrender.com"
  : "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];
function processQueue(error, token = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.headers?.Authorization &&
      // Prevent infinite loop: don't retry the refresh endpoint itself
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return api.request(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Use the api instance — NOT a raw axios call with a hardcoded URL.
        // This ensures the correct baseURL is used in both dev and production.
        const response = await api.post(
          "/auth/refresh",
          {},
          { withCredentials: true },
        );

        const { access_token } = response.data;

        localStorage.setItem("access_token", access_token);

        api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

        processQueue(null, access_token);

        originalRequest.headers["Authorization"] = "Bearer " + access_token;
        return api.request(originalRequest);
      } catch (refreshError) {
        if (import.meta.env.DEV) {
          console.error("Token refresh failed:", refreshError);
        }
        processQueue(refreshError, null);
        localStorage.removeItem("access_token");

        if (
          window.location.pathname !== "/login" &&
          window.location.pathname !== "/signup"
        ) {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default api;
