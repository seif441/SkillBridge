import { jwtDecode } from "jwt-decode";

export const setAuthToken = (token) => {
  localStorage.setItem("token", token);
};

export const getAuthToken = () => {

  const token = localStorage.getItem("token");

  if (token) {

    try {

      const decoded = jwtDecode(token);

      if (Date.now() >= decoded.exp * 1000) {

        removeAuthToken();

        return null;
      }

      return token;

    } catch {

      return null;
    }
  }

  return null;
};

export const removeAuthToken = () => {
   if (localStorage.getItem("token")) {
  localStorage.removeItem("token");
   }
};