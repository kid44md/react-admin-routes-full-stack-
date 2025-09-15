import { Link, useParams, useRouteError } from "react-router";

function ErrorBoundaryAdmin(){
const {admin} = useParams();
const error = useRouteError();

if(error){
console.log(error.message);
   if(error.message != null || error.message != undefined){
        return (
        <>
        <div>
           <p>{error.message}. Please Go back to Home <Link to="/">Home</Link></p> 
        </div>
        </>
    );
   } 
if(error.status === 401 && error.response.data.message === "Access Denied: No Token Provided"){
        return (<>
    <div>
        <p>Error!</p>
        <p>Please to go back to Home and logged back in.<Link to="/signup">Sign Up</Link></p>
    </div>
        </>);

}else if(error.status === 401 && error.response.data === "Admin account doesn't exists"){
        return (<>
    <div>
        <p>{admin} account does not exist!!!</p>
        <p>Please create the account <Link to="/signup">Sign Up</Link></p>
    </div>
        </>);
}else if(error.status === 403 && error.response.data.message === "Invalid Token"){
   return (<>
    <div>
        <p>Session Expired!</p>
        <p>Please create the account <Link to="/admin-login">Admin Log in</Link></p>
    </div>
        </>);
}else if(error.status === 404){
    return(
        <>
        <div>
            {error.response.data === "Admin account doesn't exist" ? 
            <p>{admin} account doesn't exist! Please go back to Home <Link to="/">Home</Link></p>
        : <p>Unauthorized Access! Please go back to Home <Link to="/">Home</Link></p>}
        </div>
        </>
    );
}




}



}

export default ErrorBoundaryAdmin;