import { AdminAPI } from "../../Services/AdminAPIServices/adminAPIClass";
import { CustomError } from "../customError";
export default async function getAllUsersLoader({params}){
const adminAPI = new AdminAPI();
try {
let parseToken = JSON.parse(localStorage.getItem(params.admin));
if(parseToken === null){
    throw new CustomError(400, "Unexpected Error");
}
adminAPI.setToken(parseToken.token);
const response =  await adminAPI.getAllUser(params.admin);
return response.data;
} catch (error) {
    throw error;
    }
}