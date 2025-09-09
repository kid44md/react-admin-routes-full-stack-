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
console.log(response);
    if(response.status === 200){
        setStatus('done');
        setIsValid(true);
        return;
    }
}
catch(error){
    console.log(error);
    if(error.status === 403 || error.status === 401){
        setStatus('done');
         setIsValid(false);
         return;
    }
}
    }
fetchData();
});

console.log(isValid);
// if(){
//     return children;
// }else if(!isValid){

//     return (
//         <Navigate to="/signup"/>
//     );
// }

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





// function ProtectedUser({children}){
// let {user}= useParams();
// console.log(children);
// const [isValid, setIsValid] = useState(true);

// function isAuthenticated(){
//     return localStorage.getItem(user) !== null;
// }

// return isAuthenticated() ? children : <Navigate to="/Home/signup"/>;

// }

// export default ProtectedUser;


//     const [isValid, setIsValid] = useState();
// let {user}= useParams();
// console.log(user);
//    authentication(user).then((response)=>{
//     return setIsValid(response);
// }).catch((error)=>{return setIsValid(error)}); 
//   console.log(authentication(user));
//    console.log(isValid);

//    console.log(isValid);

// return authentication(user) == true ? children : <div>Didn't work</div>;