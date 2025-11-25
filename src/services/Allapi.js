import { CommonApi } from "./CommonApi";
import SERVERURL from "./Serverurl";

//api definition for registration
export const registerApi=async(userDetails)=>{
    return await CommonApi('POST',`${SERVERURL}/add-student`,userDetails,'')
}

//api definition for login
export const loginApi=async(userDetails)=>{
    return await CommonApi('POST',`${SERVERURL}/approve-student`,userDetails,'')
}