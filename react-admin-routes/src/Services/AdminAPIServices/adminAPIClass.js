import axios from "axios";

export class AdminAPI{
    /* # turn a variable into a private variable */
#adminAPIService = axios.create({
        baseURL:"http://localhost:4000/api-admin/", 
    });
#token = "";
    setToken(userToken){
    this.#token = userToken;
    }
    getToken(){
        return this.#token;
    }
    getAdminData(adminName){
        return this.#adminAPIService.get(`/get-admin/${adminName}`, 
            {
                headers:{
                authorization: this.getToken()
                }
            }
        );
    }
    editAdminName(adminName, newAdminName ){
        /* handles editing the admin name */
        return this.#adminAPIService.put(`/edit-admin-name/${adminName}`, {username:newAdminName},
            {
                headers:{
                authorization: this.getToken()
                }
            }
        );
    }
editAdminPassword(adminName, newAdminPassword){
    /* edit admin password */
     return this.#adminAPIService.put(`/edit-admin-password/${adminName}`, {password:newAdminPassword},
            {
                headers:{
                authorization: this.getToken()
                }
            }
        );
}


editAdminPriviledge(adminName, currentPriviledge){
    /* edit admin password */
     return this.#adminAPIService.put(`/edit-admin-priviledge/${adminName}`, {priviledge:currentPriviledge},
            {
                headers:{
                authorization: this.getToken()
                }
            }
        );
}

       getAllUser(adminName) {
      return  this.#adminAPIService.get(`/get-all-users/${adminName}`,
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
      
    }
    editUserInfoName(){
    /* handles editing the user's username */
    }
    editUserInfoPassword(){
    /* handles the edits the user password */
    }
}

