import axios from "axios";
let adminURL = import.meta.env.VITE_API_URL;
// let frontEndURL = import.meta.env.VITE_API_URL;
console.log(import.meta.env);

let imageURL = "https://wtsacademy.dedicateddevelopers.us/uploads/product";

let profileURL = "https://wtsacademy.dedicateddevelopers.us/uploads/user/profile_pic";


// if (import.meta.env.VITE_APP_ENV === "production"){
//     adminURL = "https://wtsacademy.dedicateddevelopers.us/api";
//     frontEndURL = "https://wtsacademy.dedicateddevelopers.us/api";
    
// }
export const baseURL = adminURL;

let axiosInstance = axios.create({
    baseURL,
   
});

export const productDetailsPath = (media) => {
  return imageURL + `/${media}`;
}

export const profileDetailsPath = (media) => {
  return profileURL+`/${media}`;
}
// config={
//   method: "get",
//   url: "/products",
//   baseURL: "https://wtsacademy.dedicateddevelopers.us/api",
//   headers: {}
// }
axiosInstance.interceptors.request.use(
    async function (config) {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      if (token !== null && token !== undefined) {
        config.headers["x-access-token"] = token;
      }
      return config;
    },
    function (err) {
      return Promise.reject(err);
    }
  );

  // export const fetchBaseQueryInstance = () => {
  //   return {
  //     baseUrl: baseURL,
  //     prepareHeaders: (headers) => {
  //       headers.set(
  //         "x-access-token",
  //         localStorage.getItem("token") || sessionStorage.getItem("token")
  //       );
  
  //       return headers;
  //     },
  //   };
  // };
  
export default axiosInstance;