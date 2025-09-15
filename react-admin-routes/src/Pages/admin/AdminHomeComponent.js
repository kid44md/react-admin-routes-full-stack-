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
    <Link to={{pathname:`/Admin-Home/${id}`}}>Home</Link>
    <Link onClick={handleLogout}>Log out</Link>
    </nav>
    </>);
}

function AdminHome(){
    let {admin} = useParams();
    return (
<>
    <div>
        <div>
            <h3>User Home</h3>
        </div>
        <header>
            <UserNavBar id={admin} />
        </header>
    </div>
    <main>
          <Outlet></Outlet>
    </main>
</>

    );
}

export default AdminHome;
