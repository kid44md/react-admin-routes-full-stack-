import { Navigate, redirect, useParams } from "react-router";
import { axiosInstanceUser } from "../../Services/userAPIServices/userService";
import { useEffect, useState } from "react";


function ProtectedUser({children}){
let {user} = useParams();
const [isValid, setIsValid] = useState();
const [status, setStatus] = useState('Loading.....');
useEffect(()=>{
const fetchData = async ()=>{
let token = localStorage.getItem(user);
try {
const response = await axiosInstanceUser.get('/api/protected',
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
)
;
    if(response.status === 200){
        setStatus('done');
        setIsValid(true);
        return;
    }
}
catch(error){
    
    if(error.status === 403 || error.status === 401){
        
        setStatus('done');
         setIsValid(false);
         return;
    }
}
    }
fetchData();
});


if(status == 'Loading...'){
    return <p>loading....page</p>;
} else if( status == 'done' && isValid == true){
    return children;
}else if(status == 'done' && !isValid){
    return (
        <Navigate to="/signup"/>
    );
}


}
export default ProtectedUser;





