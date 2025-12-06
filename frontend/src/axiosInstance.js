import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5001/api", // 👈 your backend base URL
});

export default axiosInstance;
