import { useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import styles from '../../Styles/Userdashboard.module.css'
function Dashboard (){
const {user} = useParams();
const data = useLoaderData();
const [displayRecords, setDisplayRecords] = useState(data);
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
                <li><b>Current Username:</b> {displayRecords.Username}</li>
                <li><b>Password:</b> {displayRecords.Password}</li>
                <li><b>Admin Priviledge:</b> {displayRecords.Admin == false ? "false" :"true"}</li>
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