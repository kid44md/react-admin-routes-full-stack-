import { useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import {CustomError} from "../../loaders/customError";

import { AdminAPI } from "../../Services/AdminAPIServices/adminAPIClass";
import styles from '../../Styles/admin pages/adminEditStandardUser.module.css'
function AdminEditUser(){
const params = useParams();
const data = useLoaderData();
const [isAdmin, setIsAdmin] = useState(data.Admin);
const navigate = useNavigate();
const [showForm, setShowForm] = useState("");
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [notAuth, setNotAuth] = useState("");
const [isDeleted, setIsDelete] = useState(false);
const [errorResponse, setErrorResponse] = useState("");
const adminAPI = new AdminAPI();
async function handleChangeUserName(e){
e.preventDefault();
if(username === ""){
    return;
}
try {
let parseToken = JSON.parse(localStorage.getItem(params.admin));
if(parseToken === null){
  throw new CustomError(400, "Something went wrong, redirect to login")
}
adminAPI.setToken(parseToken.token);
let response = await adminAPI.modifyUserNameInDB(params.admin, data._id, username);
if(response.status === 200){
     navigate(0);
}
} catch (error) {
    if(error.status === 403){
        //immediately redirect them to the home page
        setNotAuth("unauthorized");
        setTimeout(()=>{
        navigate('/');
        },2000);
    }else if (error.status === 400){
        //error response 
        setErrorResponse("User_Exist");
    }else if (error.statusCode === 400){
        // redirect the user back to the login page 
        setNotAuth("unauthorized");
        setTimeout(()=>{
        navigate('/admin-login');
        },2000);
    }
}


}

async function handleChangeUserPassword(e){
    e.preventDefault();
if(password === ""){
    return;
}
try {
let parseToken = JSON.parse(localStorage.getItem(params.admin));
if(parseToken === null){
  throw new CustomError (400,"Something went wrong, redirect to login")
}
adminAPI.setToken(parseToken.token);
let response = await adminAPI.modifyUserPasswordInDB(params.admin, data._id, password);
if(response.status === 200){
     navigate(0);
}
} catch (error) {
     if(error.status === 403){
        //immediately redirect them to the home page
        setNotAuth("unauthorized");
        setTimeout(()=>{
        navigate('/');
        },2000);
    }else if (error.statusCode === 400){
        // redirect the user back to the login page 
        setNotAuth("unauthorized");
        setTimeout(()=>{
        navigate('/admin-login');
        },2000);
    }else {
        setTimeout(()=>{
        navigate('/admin-login');
        },2000);
    }
}
}

async function handleChangeAdminPriviledge(e){
    e.preventDefault();
if(isAdmin === data.Admin){
    return; 
}
try {
let parseToken = JSON.parse(localStorage.getItem(params.admin));
if(parseToken === null){
  throw new CustomError (400,"Something went wrong, redirect to login")
}
adminAPI.setToken(parseToken.token);
let response = await adminAPI.modifyUserPriviledgeInDB(params.admin, data._id, isAdmin);
if(response.status === 200){
     navigate(0);
}
} catch (error) {
}
}


async function handleDeleteAccount(event, _id){
event.preventDefault();
try {
let parseToken = JSON.parse(localStorage.getItem(params.admin));
if(parseToken === null){
  throw new CustomError (400,"Something went wrong, redirect to login")
}
adminAPI.setToken(parseToken.token);
let response = await adminAPI.deleteAUserFromDB(params.admin,_id);
if(response.status === 200){
    setIsDelete(true);
    setTimeout(()=>{
navigate(-1);
    }, 2000);
}
} catch (error) {
    
}


}

return (
    <> 
<div style={{ justifyItems:"center"}}>
    <br></br>
    <table>
        <thead>
            <tr>
                <th>Username</th>
                <th>Password</th>
                <th>Admin Priviledge</th>
                <th>Edit Username</th>
                <th>Edit Password</th>
                <th>Edit Admin Priviledge</th>
                <th>Delete Account</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>{data.Username}</td>
                <td>{data.Password}</td>
                <td>{!data.Admin ? "false":"true"}</td>
                <td>
                    {showForm === "" &&<button onClick={()=>{setShowForm("User-form")}}>Edit</button>}
                    {showForm === "User-form" &&<button onClick={()=>{setShowForm("")}}>Close Edit</button>}
                </td>
                <td>
                    {showForm === "" && <button onClick={()=>{setShowForm("Password-form")}}>Edit</button>}
                    {showForm === "Password-form" && <button onClick={()=>{setShowForm("")}}>Close
                        Edit</button>}
                </td>
                <td>
                    {showForm === "" && <button onClick={()=>{setShowForm("Admin-form")}}>Edit</button>}
                    {showForm === "Admin-form" && <button onClick={()=>{setShowForm("")}}> Close
                        Edit</button>}
                </td>
                <td><button type="button" onClick={(event)=>{handleDeleteAccount(event,data._id)}}>Delete</button></td>
            </tr>
        </tbody>
    </table>
</div>

{showForm === "User-form" && 
<div className={styles['username-form-container']}>
<form>
    <div className={styles['userInput-container']}>
    <label>Modify Username:</label>
    <input type="text" onChange={(e)=>{setUsername(e.target.value)}} placeholder="enter new username"></input> 
    {errorResponse === "User_Exist" && <p>Username is already taken!</p>} 
    </div>
    <div>
    <button onClick={handleChangeUserName}>Change Username</button>
    </div>
    </form>
</div>}
 {showForm === "Password-form" && 
<div className={styles['password-form-container']}>
    <form>
    <div className={styles['passwordInput-container']}>
    <label>Modify Password:</label>
    <input type="text" onChange={(e)=>{setPassword(e.target.value)}} placeholder="enter new password"></input>  
    </div>
    <div>
    <button type="button" onClick={handleChangeUserPassword}>Change Password</button>
    </div>
    </form>
</div>}
{showForm === "Admin-form" && 
<div className={styles['admin-form-container']}>
    <form>
    <div className={styles['adminInput-container']}>
    <label> Modify Admin Priviledge:</label>
    <input type="checkbox" onChange={(e)=>{setIsAdmin(e.target.checked)}} defaultChecked={isAdmin}></input>
    <p>✅ = Yes / ☐ = No</p>  
    </div>
    <div>
    <button  type="button" onClick={handleChangeAdminPriviledge}>Change Priviledge Status</button>
    </div>
    </form>
</div>
}

{notAuth === "unauthorized" &&
<div>
    <p> Unauthorized Access! You're being redirected!</p>
</div>
}
{isDeleted && <p> Account is being deleted......</p>}
</>
)
}

export default AdminEditUser;
