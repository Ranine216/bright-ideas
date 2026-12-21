import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  const data = response.data;

  localStorage.setItem("user", JSON.stringify(data));
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};

export const logout = async () => {
  const user = getCurrentUser();

  try {
    // Prévient le serveur (pour lastLogoutAt). Si la route n'existe pas, on ignore l'erreur.
    await axios.post(`${API_URL}/logout`, { email: user?.email });
  } catch (error) {
    // La déconnexion locale doit toujours fonctionner
  } finally {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};