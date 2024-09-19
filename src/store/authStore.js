// src/store/authStore.js
import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

const getAccessToken = () => {
  const initToken =
    typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const storedUser = JSON.parse(initToken) ?? null;
  return storedUser?.access ?? null;
};

const useAuthStore = create((set) => {
  // Retrieve token from localStorage
  const token = getAccessToken();
  let decodedToken = null;

  // Check if token exists before attempting to decode
  if (token) {
    decodedToken = jwtDecode(token);
  }

  return {
    setToken: () => {
      // Store token in localStorage
      // Decode the new token and update state
      const accessToken = getAccessToken();
      console.log(accessToken);
      set({
        token: accessToken,
        decodedToken: jwtDecode(accessToken),
      });
    },

    setDecodedToken: (newDecodedToken) => {
      set({
        decodedToken: newDecodedToken,
      });
    },

    getDecodedToken: () => {
      // Return the current decoded token
      const state = useAuthStore.getState();
      return state.decodedToken;
    },

    removeToken: () => {
      set({ token: null, decodedToken: null });
    },
    token: token,
    decodedToken: decodedToken,
  };
});

export default useAuthStore;
