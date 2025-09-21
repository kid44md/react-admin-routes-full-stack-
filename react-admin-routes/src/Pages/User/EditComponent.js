import styles from '../../Styles/user pages/edit.module.css';
import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { axiosInstanceUser } from "../../Services/userAPIServices/userService";

function Edit(){
const data = useLoaderData();
const navigate = useNavigate();
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [errorPassInput, setErrorPassInput] = useState("");
const [errorUserInput, setErrorUserInput] = useState("");
const [errorUser, setErrorUser] = useState("");
const [updateStatus, setUpdateStatus] = useState("");
const [showUserInput, setShowUserInput] = useState(false);
const [showPassInput, setShowPassInput] = useState(false);

async function handleChangeUsername(){
setErrorUserInput("");
if(username === "" || username === ''){
    setErrorUserInput("Username");
    return;
    }
    try {
        let parseToken = JSON.parse(localStorage.getItem(data.Username));
        const response = await axiosInstanceUser.post('/api/change-username', {username:username}, {
              headers: {
                  Authorization: `${parseToken.token}`
              }});
        if(response.status === 200){
            localStorage.setItem(username, JSON.stringify({token:response.data.token}));
            localStorage.removeItem(data.Username);
            setShowUserInput(false);
            setUpdateStatus("user-updated");
            navigate(`/User-Home/${username}/Edit-User`, { state: { user: username } })
        }
    } catch (error) {
        if(error.status === 404){
        setErrorUser('UserError');
            return;
        }
        
    }
}

async function handleChangePassword(){
if(password === "" || password === ''){
    setErrorPassInput("Password");
    return; 
    }
 try {
    console.log(password);
    let parseToken = JSON.parse(localStorage.getItem(data.Username));
        const response = await axiosInstanceUser.post('/api/change-password', {password:password}, {
              headers: {
                  Authorization: `${parseToken.token}`
              }});
              if(response.status === 200){
                setShowPassInput(false);
                setUpdateStatus("pass-updated");
                setTimeout(()=>{
                navigate(0);        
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
            <p><b>Username:</b>: {data.Username}</p> 
            {updateStatus === "user-updated" && <p className={styles['user-updated']}><b>Username is update!!</b></p>}
            <button type="button" onClick={() => setShowUserInput(!showUserInput) }>Change Username</button>
            <p><b>Password:</b>: {data.Password}</p> 
            {updateStatus === "pass-updated" &&  <p className={styles['pass-updated']}><b>Password is updating....!!</b></p> }
            <button type="button" onClick={() => setShowPassInput(!showPassInput) } >Change Password</button>
            <p><b>Admin Priviledge:</b> {data.Admin === false ? "false" :"true"}</p>
 </div>
    </div>

   { showUserInput &&  <div>
        <label>Username:</label>
        <br></br>
        <input type="text" onChange={(e)=>setUsername(e.target.value)}></input>
        {errorUserInput === "Username" && <p className={styles['user-input-error']}>Username is required!!</p>} 
        {errorUser === "UserError" && <p className={styles['user-error-response']}>Username already Exist!!</p>}  
        <br></br>
        <button type="button" onClick={handleChangeUsername}>Update Username</button>
    </div>
}
{showPassInput && 
    <div>
        <label>Password:</label>
        <br></br>
        <input type="text" onChange={(e)=>setPassword(e.target.value)}></input>
       {errorPassInput === "Password" && <p className={styles['password-input-error']}>Password is required!!</p>} 
        <br></br>
        <button type="button" onClick={handleChangePassword}>Update Password</button>
    </div>
}
</>

)

}

export default Edit;