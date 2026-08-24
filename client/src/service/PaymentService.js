// import axios from "axios";
// export const createRazorpayOrder= async(data)=>{
//     return await axios.post(
//         "http://localhost:8080/api/v1.0/payments/create-order",
//     data,
//     {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     } 
//     )
// }

// export const verifyRazorpayPayment= async(paymentData)=>{
//     return await axios.post(
//          "http://localhost:8080/api/v1.0/payments/verify",
//     paymentData,
//     {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     }
//     );
// };


import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const createRazorpayOrder = async (data) => {
  return await axios.post(
    `${API_URL}/payments/create-order`,
    data,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

export const verifyRazorpayPayment = async (paymentData) => {
  return await axios.post(
    `${API_URL}/payments/verify`,
    paymentData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};