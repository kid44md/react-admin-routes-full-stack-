import { Link, Outlet, useParams } from "react-router";
import ProtectedUser from "./ProtectedUser";




function UserNavBar({id}){
    return (<>
            <nav>
    <Link to={{pathname:`/User-Home/${id}`}}>Home</Link>
    <Link to="settings">Settings</Link>
</nav>
    </>);
}

function UserHome(){
    let {user} = useParams();
    return (
<ProtectedUser>
    <div>
        <div>
            <h3>User Home</h3>
        </div>
        <header>
            <UserNavBar id={user} />
        </header>
    </div>
    <main>
        <Outlet></Outlet>
    </main>
</ProtectedUser>


    );
}

export default UserHome;

