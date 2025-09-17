import { useState } from "react";
import { useLoaderData, useParams } from "react-router";

function AdminAllUsers(){
const data = useLoaderData();
const {admin} = useParams();
// const [userData, setUserData] = useState(data);
const filterData = data.filter((user)=> user.Username !== admin);
// const filterData = userData.filter((user)=> user.Username !== admin);

function handleEdit(user){

}

return (
    <>
    <h1>Hello</h1>

    <table>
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
          <td><button type="button" onClick={handleEdit(record.Username)}>Edit {record.Username}'s Profile</button></td> 
       </tr>
    ))}
    </tbody>
   </table>    
    </>
)
}

export default AdminAllUsers;