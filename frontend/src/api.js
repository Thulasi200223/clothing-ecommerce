// src/api.js
import axios from "axios";

// ✅ Create a reusable Axios instance that matches backend port
const API = axios.create({
  baseURL: "http://localhost:5001", // ✅ MUST match backend port
});

// ✅ Export to use in all frontend files
export default API;
