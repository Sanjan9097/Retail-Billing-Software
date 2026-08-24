// import axios from "axios";
// export const addUser= async(user)=>{

//  return await axios.post(
//     "http://localhost:8080/api/v1.0/admin/register",
//     user,
//     {
//       headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//     }
//   );

// };

// export const deleteUser= async(userId)=>{
//    return axios.delete(`http://localhost:8080/api/v1.0/admin/users/${userId}`, {
//     headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//   }); 
// };

// export const fetchUsers= async()=>{
//     return await axios.get("http://localhost:8080/api/v1.0/admin/users", {
//     headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//   });
// };

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const addUser = async (user) => {
  return await axios.post(
    `${API_URL}/admin/register`,
    user,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

export const deleteUser = async (userId) => {
  return await axios.delete(
    `${API_URL}/admin/users/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

export const fetchUsers = async () => {
  return await axios.get(
    `${API_URL}/admin/users`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};