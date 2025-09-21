import { AdminAPI } from "../../Services/AdminAPIServices/adminAPIClass";
import { CustomError } from "../customError";
export default async function getAdminUserLoader ({params}){
    const adminapi = new AdminAPI();
    try {
        /* if token is null send status 403, forbidden access, from the back end */
        console.log(params.admin);
        let parseToken = JSON.parse(localStorage.getItem(params.admin));
        if(parseToken === null){
            throw new CustomError(400, "Unexpected Error!");
        }
        adminapi.setToken(parseToken.token);
        const response = await adminapi.getAdminData(params.admin);
        console.log(response);
        return response.data;
    } catch (error) {
        console.log(error);
       throw error;
    }
}
