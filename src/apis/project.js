import {axiosInstance} from "../config/axiosConfig"
// import axios from "axios";
export const ProjectApi=async ()=>{
    try {
        // console.log("URL:", import.meta.env.VITE_BACKEND_URL);
        const response=await axiosInstance.post("/api/v1/project");
        // alert(response.data.message)
        console.log(response.data.message)
        return response.data;

    } catch (error) {
        console.log(error);
        throw error;
    }
}