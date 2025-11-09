import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "https://api.yourbackend.com", // Replace later
  headers: { "Content-Type": "application/json" },
});
