import axios from "axios";

const API = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://emp-management-backend-yoa9.onrender.com/api"
      : "http://localhost:5000/api"),

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

export default API;