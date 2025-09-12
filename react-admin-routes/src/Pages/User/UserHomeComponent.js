import { Link, Outlet, redirect, useParams } from "react-router";
import {useNavigate} from 'react-router-dom';
import styles from '../../Styles/userhome.module.css';




function UserNavBar({id}){
    const navigate = useNavigate();
    function handleLogout(){
        //remove the token and redirect the user to the login
        localStorage.removeItem(id);
        navigate('/login');
    }
    return (<>
    <nav>
    <Link to={{pathname:`/User-Home/${id}`}}>Home</Link>
    <Link to="Edit-User">Edit</Link>
    <Link onClick={handleLogout}>Log out</Link>
    </nav>
    </>);
}

function UserHome(){
    let {user} = useParams();
    return (
<>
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
</>

    );
}

export default UserHome;

