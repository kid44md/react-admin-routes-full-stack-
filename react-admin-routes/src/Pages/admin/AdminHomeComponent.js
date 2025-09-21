import { Link, Outlet, useParams } from "react-router";
import {useNavigate} from 'react-router-dom';
import styles from '../../Styles/admin pages/adminHome.module.css'




function UserNavBar({id}){
    const navigate = useNavigate();
    function handleLogout(){
        //remove the token and redirect the user to the login
        localStorage.removeItem(id);
        navigate('/login');
    }
    return (<>
    <nav>
    <Link to={{pathname:`./`}}>Home</Link>
    {/* <Link to={{pathname:`/Admin-Home/${id}`}}>Home</Link> */}
    <Link onClick={handleLogout}>Log out</Link>
    <Link to={{pathname:`all-users`}}>Display All Users</Link>
    </nav>
    </>);
}

function AdminHome(){
    let {admin} = useParams();
    return (
<>
    <div>
        <div className={styles['page-header']}>
            <h3>{admin}'s Home</h3>
        </div>
        <header className={styles['header-container']}>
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
