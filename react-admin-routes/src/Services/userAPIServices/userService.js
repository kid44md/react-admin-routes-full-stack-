import axios from "axios"



export const axiosInstanceUser = axios.create({
    baseURL:'http://localhost:4000'
});


/* 
this will be implemented in a future project coming up
function get token from the localstorage (param/id/user) 

return localstorage


*/