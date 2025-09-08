import axios from "axios"

export const axiosInstanceUser = axios.create({
    baseURL:'http://localhost:4000', 
    headers:{
        Authorization:`Bearer ${token}`
    }
})