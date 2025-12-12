import axios from "axios";

// Base URL of your FastAPI backend
const API = axios.create({
  baseURL: "http://127.0.0.1:8000", // your FastAPI backend URL
});

export default API;
