import { create } from "zustand";
import { loginUser, logoutUser, getCurrentUser, registerUser } from "../services/authService";

export const useAuthStore = create((set) => ({
  user: getCurrentUser(),

  login: (info) => {
    const res = loginUser(info);
    if (res.success) set({ user: res.user });
    return res;
  },

  register: (info) => registerUser(info),

  logout: () => {
    logoutUser();
    set({ user: null });
  },
}));