import { getUserFriendlyErrorMessage } from "@/constant/common";
import axios from "axios";

const commonHeadres = () => {
    axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;
    axios.defaults.headers.common['Authorization'] = 'Bearer ' + localStorage.getItem('token');
    axios.defaults.headers.common['x-api-key'] = process.env.NEXT_PUBLIC_API_LICENCE;
    axios.defaults.withCredentials = true
}

const CheckError = (res: any) => {
    if (res.status === 401) {
        // toast.error('Token Expired, Please login Again.')
        localStorage.removeItem('token')
        return false;
    }
}

const errorData = (error: any) => {
    process.env.NEXT_PUBLIC_SHOW_ERRORS == 'true' && console.log(error.response);
    CheckError(error.response)
    getUserFriendlyErrorMessage(error)
    return error.response;
}

const AxiosHelper = {
    getData: async (url: string, formData?:any) => {
        try {
            commonHeadres()
            var data = await axios.get(url, { params: formData })
            return data;
        } catch (error) {
            return errorData(error)
        }
    },
    postData: async (url: string, formData?: any, type: boolean = false) => {
        try {
            commonHeadres()
            var data = await axios.post(url, formData, { headers: { "Content-Type": type ? "multipart/form-data" : "application/json" } })
            console.log("data 00000", data)
            return data;
        } catch (error) {
            return errorData(error)
        }
    },
    putData: async (url: string, formData: any, type: boolean = false) => {
        try {
            commonHeadres()
            var data = await axios.put(url, formData, { headers: { "Content-Type": type ? "multipart/form-data" : "application/json" } })
            return data;
        } catch (error) {
            return errorData(error)
        }
    },
    deleteData: async (url: string) => {
        try {
            commonHeadres()
            var data = await axios.delete(url)
            return data;
        } catch (error) {
            return errorData(error)
        }
    }
}


export default AxiosHelper;