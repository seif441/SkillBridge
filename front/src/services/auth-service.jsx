import apiClient from "../api/api.client";

class AuthService {
  login(payload) {
    return apiClient.post("/Auth/login", payload).then((res) => res.data);
  }

  registerClient(payload) {
    return apiClient
      .post("/Auth/register/client", payload)
      .then((res) => res.data);
  }

  registerProvider(payload) {
    return apiClient
      .post("/Auth/register/provider", payload)
      .then((res) => res.data);
  }
}

export const authService = new AuthService();
