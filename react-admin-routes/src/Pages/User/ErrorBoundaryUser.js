import { Link, useRouteError } from "react-router";

function ErrorBoundaryUser({children}){
const error = useRouteError();
console.log(error);

if(error == null){
 return children;
}
////
if(error !== null && error.message === "Session Expired"){
return (
    <div>
        <p>Your {error.message}! Please log back in</p>
        <Link to='/login'>Log in</Link>
    </div>
);
////
} else if(error !== null && error.message === "Username"){
return (
    <div>
        <p>Username doesn't exist!  Please create an account</p>
        <Link to='/signup'>Sign up</Link>
    </div>
);
} else if(error !== null && error.message === "Unauthorized"){
    return (
    <div>
        <p>Access Denied. This is admin account, please login using the admin login link</p>
        <Link to='/admin-login'>Admin log in</Link>
    </div>
);
}



}

export default ErrorBoundaryUser;