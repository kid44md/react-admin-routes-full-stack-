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
        /* getting the admin info */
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
        /* getting all of the users from the db */
      return  this.#adminAPIService.get(`/get-all-users/${adminName}`,
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
      
    }

    getSingleUser(adminName, userId){
        /* Getting the single user from the db */
    return  this.#adminAPIService.get(`/admin/${adminName}/get-user/${userId}`,
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
}

    modifyUserNameInDB(adminName, userId, username){
    /* handles the modification of the user's username */
     return  this.#adminAPIService.put(`/admin/${adminName}/edit-user-username/${userId}`,{username:username},
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
    }
    modifyUserPasswordInDB(adminName, userId, password){
    /* handles the modification of the user password */
     return  this.#adminAPIService.put(`/admin/${adminName}/edit-user-password/${userId}`, {password:password},
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
    }
    modifyUserPriviledgeInDB(adminName, userId, newAdminPrivil){
        /* handles the modification of the user priviledge */
     return  this.#adminAPIService.put(`/admin/${adminName}/edit-user-adminPriviledge/${userId}`,{isAdmin:newAdminPrivil},
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
    }


deleteAUserFromDB(adminName, userId){
     return  this.#adminAPIService.delete(`/admin/${adminName}/delete-user/${userId}`,
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
}

AddNewUser(adminName, username, password, adminPrivil){
        return  this.#adminAPIService.post(`/add-new-user/${adminName}`,
            {username:username, password:password, isAdmin:adminPrivil},
            {
                headers: {
                    authorization: this.getToken()
                }
            }
        );
}

}

