import { AdminAPI } from "../../Services/AdminAPIServices/adminAPIClass";
import { CustomError } from "../customError";
async function GetSingleUser({params}){
    const adminAPI = new AdminAPI();
    try {
        let parseToken = JSON.parse(localStorage.getItem(params.admin));
        if(parseToken === null){
        throw (new CustomError(400, "Unexpected Error, please Log out and log back in"))
        }
        adminAPI.setToken(parseToken.token);
        const response = await adminAPI.getSingleUser(params.admin, params.id);
        return response.data;
    } catch (error) {
        console.log(error);
        throw (new CustomError(error.status, error.response.data.error));
    }
}
export default GetSingleUser;