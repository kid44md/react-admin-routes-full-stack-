
import { useLoaderData, useNavigate, useParams } from "react-router";
import styles from '../../Styles/user pages/Userdashboard.module.css'
function Dashboard (){
const {user} = useParams();
const data = useLoaderData();
const navigate = useNavigate();
function handleClickEdit(){
    navigate('Edit-User');
}

return (
    <>
    <div className={styles['dashboard-header-container']}>
        <h2>{user}'s Dashboard</h2>
    </div>
    <div>
        <div className={styles['information-header-container']}>
                <h4>{user}'s Profile Information</h4>
        </div>
        <div>
                
                
                
               <ul>
                <li><b>Current Username:</b> {data.Username}</li>
                <li><b>Password:</b> {data.Password}</li>
                <li><b>Admin Priviledge:</b> {data.Admin === false ? "false" :"true"}</li>
               </ul>
                
        </div>
        <div className={styles['edit-button-container']}>
            <button type="click" onClick={handleClickEdit}><b>Edit Information</b></button>
        </div>
    </div>
    </>
        
)



}


export default Dashboard;