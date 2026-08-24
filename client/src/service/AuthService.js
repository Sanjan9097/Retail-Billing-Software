// import axios from "axios";
// export const login= async (data)=>{
//    console.log(data);
//    return await axios.post("http://localhost:8080/api/v1.0/login",data);
// };

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (data) => {
    return await axios.post(`${API_URL}/login`, data);
};