import axios from "axios";

export class AdminAPI{
    /* # turn a variable into a private variable */
#adminAPIService = axios.create({
        baseURL:"http://localhost:4000", 
    })
    //
#token = "";
    constructor(){

    }
    setToken(userToken){
    this.#token = userToken;
    }
    getToken(){
        return this.#token;
    }
    getAdminData(admin){
        return this.#adminAPIService.get(`/api/get-admin/${admin}`, 
            {
                headers:{
                authorization: this.getToken()
                }
            }
        );
    }

    editAdminData(username = null, password = null){
        /* handles editing the admin information */
    }

    editUserInfoName(){
    /* handles editing the user's username */
    }
    editUserInfoPassword(){
    /* handles the edits the user password */
    }
}

