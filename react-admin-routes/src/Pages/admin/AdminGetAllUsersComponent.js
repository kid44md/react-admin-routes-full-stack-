
import { useLoaderData, useNavigate, useParams } from "react-router";
import styles from '../../Styles/admin pages/AdminShowAllUsers.module.css';
import { Link } from "react-router";
function AdminAllUsers(){
const data = useLoaderData();
const {admin} = useParams();
const navigate = useNavigate();
const filterData = data.filter((user)=> user.Username !== admin);
const handleEdit = (user) =>{
// navigate(`/Admin-Home/${admin}/Edit-User/${user}`);
navigate(`../Edit-User/${user}`);
} 
    



return (
    <>
    <div className={styles['table-outer-container']}>
    <table className={styles['table-container']}>
        <thead>
        <tr>
        <th>Username</th>
        <th>Password</th>
        <th>Admin Priviledge</th>
        <th>Options</th>
    </tr>
        </thead>
    <tbody>
        {filterData.map((record)=>(
        <tr key={record._id}>
        <td>{record.Username}</td> 
        <td>{record.Password}</td> 
          <td>{!record.Admin ? "false" :" true"}</td>
          <td><button type="button" onClick={()=>{handleEdit(record._id)}}>Edit {record.Username}'s Profile</button></td> 
       </tr>
    ))}
    </tbody>
   </table>
   </div>   
   <br></br> 
   <div>
<Link to={{pathname:'../add-new-user'}}>Add New Account</Link>
   </div>
    </>
)
}

export default AdminAllUsers;