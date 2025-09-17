import { Link, useRouteError } from "react-router";
function ErrorBoundaryAdmin() {
    const error = useRouteError();
    if (error !== null) {
        if (error.statusCode === 400 || error.status === 400) {
            return (<>
                <div>
                    {error.statusCode ? <p>{error.message}</p> : <p>Ooops sorry for the error!</p>}
                    <p>Please log back in <Link to="/admin-login">Log In</Link></p>
                </div>
            </>);
        } else if (error.status === 401) {
            return (<>
                <div>
                    <p>Expired Session!</p>
                    <p>Please log back in <Link to="/admin-login">Log In</Link></p>
                </div>
            </>);
        } else if (error.status === 403) {
            return (<>
                <div>
                    <p>Access is Forbidden</p>
                    <p>Please go to <Link to="/">Home</Link></p>
                </div>
            </>);
        }
    }
}

export default ErrorBoundaryAdmin;