import { axiosInstanceAdmin } from "../../Services/AdminAPIServices/adminAPIService";
import { AdminAPI } from "../../Services/AdminAPIServices/adminAPIClass";
export default async function getAdminUserLoader ({params}){
    const adminapi = new AdminAPI();
   
    try {

    let parseToken = JSON.parse(localStorage.getItem(params.admin));
    if(parseToken === undefined || parseToken === null){
    throw new Error("Unauthorized Access");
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
