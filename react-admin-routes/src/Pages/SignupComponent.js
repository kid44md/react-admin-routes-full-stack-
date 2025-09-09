import { useState } from 'react';
import styles from '../Styles/signup.module.css';
import { axiosInstance } from '../Services/axiosService';
import { Link, useNavigate } from 'react-router';
import ErrorSignup from '../Components/ErrorSignup';


function AdminLink({showLink}){
    if (showLink) {
        return (

            <div className={styles['info-admin']}>
            <p>Admin Account created! Please use the <Link to="/admin-login">Admin Login</Link> Link to sign in </p>
            </div>

        );
    }

}





function Signup(){
    
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [formErrorStatus, setFormErrorStatus] = useState("");
    const [errorResponse, setErrorResponse] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [showAdminLink, setShowAdminLink] = useState(false);
    
    const navigate = useNavigate();
    
    
    function handleUsernameChange(e){
        setUsername(e.target.value);
        setFormErrorStatus("")
        setErrorResponse("");
    }
    
    function handlePasswordChange(e){
        setPassword(e.target.value);
        setFormErrorStatus("");
    }

    function handleAdminChange(e){
        setIsAdmin(e.target.checked);
    }

async function handleSignUpform(e){
    e.preventDefault();
    if(username == ""){
        setFormErrorStatus("username-error");
        return;
    }else if(password == ""){
        setFormErrorStatus("password-error")
        return;
    }

   try {
    const response = await axiosInstance.post('/api/user-signup', {username:username, password:password, isAdmin:isAdmin});
    console.log(response);
/* tell  the user to use admin login if they created admin account 
else allow the user to move toward their user profiles
*/
if(response.status === 200 ){
    if(response.data.isAdmin){
/* tell the user to use the admin login link */
    setShowAdminLink(true);
    }else{
/* redirect the user */
    localStorage.setItem(username, response.data.token);
    // navigate(`/User-Home/${username}`, {state:{user:username}});
    navigate(`/User-Home/${username}`);
    }
}

   } catch (error) {
    console.log(error);
if(error.status === 400){
    if(error.response.data.username !== null){
    setErrorResponse(error.response.data.username);
    }
}
   }
  
}

    return (
<>
<div>
<div className={styles['form-container']}>
    <form>
<div className={styles['username-container']}>
    <label>Username:</label>
    <input type="text" required placeholder="username" value={username} onChange={handleUsernameChange}></input>
    {/* error username */}
    {formErrorStatus === 'username-error' && <p className={styles['username-error']}>Username is required</p>}
   
</div>
<div className={styles['password-container']}>
    <label>Password:</label>
    <input type="text" required placeholder="password" value={password} onChange={handlePasswordChange}></input>
    {/* error password  */}
    {formErrorStatus === 'password-error' && <p className={styles['password-error']}>Password is required</p> }
   
</div>
<div className={styles['admin-container']}>
    <label>Admin:</label>
    <input type="checkbox"  defaultChecked={false} onChange={handleAdminChange}></input>
   
</div>
<div className={styles['button-container']}>
    
    <button type="submit" onClick={handleSignUpform}>Submit</button>
</div>
    </form>
</div>
<br></br>
<ErrorSignup Message={errorResponse}/>
<AdminLink showLink={showAdminLink}></AdminLink>
</div>
</>
    );
}







export default Signup;