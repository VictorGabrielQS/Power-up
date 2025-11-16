import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // URL do backend
  withCredentials: true, // envia cookies automaticamente
});

// Não precisa de interceptor para Authorization, pois o token vem do cookie
export default api;
