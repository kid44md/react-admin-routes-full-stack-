import { redirect } from "react-router";
import { axiosInstanceUser } from "../../Services/userAPIServices/userService";


export default async function getUserLoader ({params}){
    let token = localStorage.getItem(params.user);
    let error;
      try {
       if(token === null){
        throw new Error("Username"); 
       }
       let parseToken = JSON.parse(token);
          const response = await axiosInstanceUser.get(`/api/get-user/${params.user}`, {
              headers: {
                  authorization: `${parseToken.token}`
              }
          })
          // do not proceed if the user is an admin check the data 
          return response.data;
      } catch (error) {
        console.log(error);
        if (error.status === 401) {
              error = new Error("Username");
              throw error
          }else if (error.status === 403) {
            console.log("SESSION EXPIRED");
              error = new Error("Session Expired");
              throw error
          }else if (error.status == 400) {
              error = new Error("Username");
              throw error;
          }else if (error.status == 404) {
              error = new Error("Unauthorized");
              throw error;
          }else{
            throw error;
          }

      }



}


