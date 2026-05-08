import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://ecommerce-backend-complete-code-8rrw.onrender.com/api/v1",
  withCredentials: true,
});