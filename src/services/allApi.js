import { baseUrl } from "./baseUrl";
import commonApi from "./commonApi";

export const addPost=async()=>{
      return await commonApi('post',baseUrl)
} 