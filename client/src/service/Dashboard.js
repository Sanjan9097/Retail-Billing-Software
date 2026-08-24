// import axios from 'axios';

// export const fetchDashboardData = async () => {
//   return axios.get("http://localhost:8080/api/v1.0/dashboard", {
//     headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//   });
// };

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchDashboardData = async () => {
  return axios.get(`${API_URL}/dashboard`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};