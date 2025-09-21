import styles from '../../Styles/admin pages/adminedit.module.css';
import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { AdminAPI } from '../../Services/AdminAPIServices/adminAPIClass';

function AdminEdit(){
const data = useLoaderData();
const navigate = useNavigate();
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [priviledge, setPriviledge] = useState(true);
const [errorPassInput, setErrorPassInput] = useState("");
const [errorUserInput, setErrorUserInput] = useState("");
const [errorAdminInput, setErrorAdminInput] = useState("");
const [errorUser, setErrorUser] = useState("");
const [updateStatus, setUpdateStatus] = useState("");
const [showUserInput, setShowUserInput] = useState(false);
const [showPassInput, setShowPassInput] = useState(false);
const [showPrivilInput, setShowPrivilInput] = useState(false);
const adminAPI = new AdminAPI();




async function handleChangeUsername(){
    setErrorUserInput("");
    if (username === "") {
        setErrorUserInput("Username");
        return;
    }

    try {
        let parseToken = JSON.parse(localStorage.getItem(data.Username));
        adminAPI.setToken(parseToken.token);
        const response = await adminAPI.editAdminName(data.Username, username);
        if (response.status === 200) {
            localStorage.setItem(username, JSON.stringify({ token: response.data.token }));
            localStorage.removeItem(data.Username);
            setUpdateStatus("user-updated");
            setShowUserInput(!showUserInput);
            navigate(`/Admin-Home/${username}/Edit-Admin`);
        }
    } catch (error) {
        if (error.status === 403) {
            setErrorUser("Username-Duplicate");
        }
    }
}

async function handleChangePassword(){
    if (password === "") {
        setErrorPassInput("Password");
        return;
    }
    try {
        let parseToken = JSON.parse(localStorage.getItem(data.Username));
        adminAPI.setToken(parseToken.token);
        const response = await adminAPI.editAdminPassword(data.Username, password);
        if (response.status === 200) {
            setUpdateStatus("pass-updated");
            setShowPassInput(!showPassInput);
            setTimeout(() => {
                navigate(0);
            }, 3000);
        }
    } catch (error) {
        if (error.status === 403) {
            setErrorPassInput("Password-Duplicate");
        }
    }
}

async function handleChangePriviledge(){
    if(priviledge === data.Admin){
        setErrorAdminInput("Duplicate");
        return;
    }
    try {
        let parseToken = JSON.parse(localStorage.getItem(data.Username));    
        adminAPI.setToken(parseToken.token);   
        const response = await adminAPI.editAdminPriviledge(data.Username, priviledge);
        if(response.status === 200){
            setUpdateStatus("admin-updated");
            setTimeout(()=>{
                localStorage.removeItem(data.Username);
                navigate('/');
            }, 3000)
        }
    } catch (error) {
        console.log(error);
    }
}


return (
    <>
    <div className={styles['edit-header']}>
        <h3>Edit Page</h3>
    </div>
    <div>
    <div className={styles['info-header']}>
        <p>Your current information</p>
    </div>
    <div>
        <div className={styles['username-info-container']}>
        <p><b>Username:</b>: {data.Username}</p>
        {updateStatus === "user-updated" && <p className={styles['user-updated']}><b>Username is update!!</b></p>}
        {!showUserInput && <button type="button" onClick={()=> setShowUserInput(!showUserInput) }>Change
            Username</button> }
        </div>
        <div className={styles['password-info-container']}>
            <p><b>Password:</b>: {data.Password}</p>
        {updateStatus === "pass-updated" && <p className={styles['pass-updated']}><b>Password is updating....!!</b></p>
        }
       {!showPassInput && <button type="button" onClick={()=> setShowPassInput(!showPassInput) } >Change Password</button>} 
        </div>
        <div className={styles['admin-info-container']}>
        <p><b>Admin Priviledge:</b> {data.Admin === false ? "false" :"true"}</p>
         {updateStatus === "admin-updated" && <p className={styles['admin-updated']}><b>Priviledges is updating....!!</b></p>}
      {!showPrivilInput && <button type="button" onClick={()=> setShowPrivilInput(!showPrivilInput) }>Change Priviledge</button> }  
        <br></br>
            <b>Note: if you modify your priviledge, you will be redirected</b>
        </div>
    </div>
</div>
<br></br>

   <div>
{ showUserInput && <div>
     <div>
         <label>Username:</label>
         <br></br>
         <input type="text" onChange={(e)=>setUsername(e.target.value)}></input>
         {errorUserInput === "Username" && <p className={styles['user-input-error']}>Username is required!!</p>}
         {errorUser === "Username-Duplicate" && <p className={styles['user-error-response']}>Username already Exist!!</p>}

     </div>
     <div>
         <button type="button" onClick={handleChangeUsername}>Update Username</button>
     </div>
     <br></br>
     <div>
         <button type='button' onClick={()=> setShowUserInput(!showUserInput) }>Close Username</button>
     </div>
 </div>
 }
   </div>
 <br></br>
 <div>
{showPassInput && 
    <div>
        <div>
        <label>Password:</label>
        <br></br>
        <input type="text" onChange={(e)=>setPassword(e.target.value)}></input>
       {errorPassInput === "Password" && <p className={styles['password-input-error']}>Password is required!!</p>} 
        {errorPassInput === "Password-Duplicate" && <p className={styles['password-input-error']}>You can not use the same password, please use a different password!!</p>} 
        </div>
        <br></br>
        <div>
        <button type="button" onClick={handleChangePassword}>Update Password</button>
        </div>
        <br></br>
          <div>
         <button type='button' onClick={()=> setShowPassInput(!showPassInput) } >Close Password</button>
        </div>
    </div>
}
 </div>
<div>
{showPrivilInput && 
<div>
<div>
    <label>Set Admin Priviledges</label>
    <input type="checkbox" defaultChecked={true} onChange={(e)=>{setPriviledge(e.target.checked)}}></input>
    {errorAdminInput === "Duplicate" && <p className={styles['priviledge-input-error']}>Error!! Please change the your priviledge</p>}
</div>
<div>
    <button type="button" onClick={handleChangePriviledge}>Update Priviledge</button>
    </div>
      <div>
         <button type='button' onClick={()=> setShowPrivilInput(!showPrivilInput) } >Close Priviledge</button>
        </div>
</div>
}

</div>
</>

)

}

export default AdminEdit;