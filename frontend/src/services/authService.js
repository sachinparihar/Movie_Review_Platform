import api from "./api";

const authService = {
  register: async (userData) => {
    return await api.post("/auth/register", userData);
  },

  login: async (credentials) => {
    return await api.post("/auth/login", credentials);
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  getProfile: async () => {
    return await api.get("/auth/me");
  },

  updateProfile: async (userData) => {
    return await api.put(`/users/${userData.id}`, userData);
  },
};

export default authService;
