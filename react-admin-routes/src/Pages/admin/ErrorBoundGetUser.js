import { useRouteError } from "react-router";

function ErrorBoundaryGetUser(){
const error = useRouteError();
console.log(error.message);
console.log(error.statusCode);

if(error.statusCode === 400){
    return(
        <>
        <br></br>
        <div>
            {error.message}!
        </div>
        </>
    );
}else if (error.statusCode === 401){
 return(
        <>
        <br></br>
        <div>
            <p>Something unexpectedly has happened please log out and log back In!</p>
        </div>
        </>
    );
}
}

export default ErrorBoundaryGetUser;