import {axiosInstance} from "../config/axiosConfig"
// import axios from "axios";
export const pingApi=async ()=>{
    try {
        // console.log("URL:", import.meta.env.VITE_BACKEND_URL);
        const response=await axiosInstance.get("/api/v1/ping");
        // alert(response.data.message)
        console.log(response.data.message)
        return response.data;

    } catch (error) {
        console.log(error);
        throw error;
    }
}