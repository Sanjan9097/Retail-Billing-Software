// import axios from "axios";
// import Category from "../components/Category/Category";

// export const addCategory= async(category)=>{
//     return await axios.post(
//         "http://localhost:8080/api/v1.0/admin/categories",
//         category,
//         {
//             headers:{
//                 Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//         }
//     )
// }

// export const deleteCategory = async (categoryId) => {
//   return await axios.delete(
//     `http://localhost:8080/api/v1.0/admin/categories/${categoryId}`,
//     {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     }
//   );
// };

// export const fetchCategory= async ()=>{
//   const token = localStorage.getItem("token");

//     console.log("TOKEN:", token);
//     console.log("ROLE:", localStorage.getItem("role"));
    
//     return await axios.get(`http://localhost:8080/api/v1.0/categories`,{
//      headers:{
//        Authorization: `Bearer ${localStorage.getItem("token")}`, 
//      }   
//     })
// }

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const addCategory = async (category) => {
    return await axios.post(
        `${API_URL}/admin/categories`,
        category,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        }
    );
};

export const deleteCategory = async (categoryId) => {
    return await axios.delete(
        `${API_URL}/admin/categories/${categoryId}`,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        }
    );
};

export const fetchCategory = async () => {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);
    console.log("ROLE:", localStorage.getItem("role"));

    return await axios.get(`${API_URL}/categories`, {
        headers: {
            Authorization: `Bearer ${token}`,
        }
    });
};
