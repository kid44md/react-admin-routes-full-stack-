import styles from '../Styles/login.module.css';
import { useState } from 'react';
import { axiosInstance } from '../Services/axiosService';
import { Navigate, useNavigate } from 'react-router';
function Login(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [formErrorStatus, setFormErrorStatus] = useState("");
    const [errorResponse, setErrorResponse] = useState("");
    const navigate = useNavigate();

     function handleUsernameChange(e){
        setUsername(e.target.value);
        setFormErrorStatus("");
    }
    
    function handlePasswordChange(e) {
        setPassword(e.target.value);
        setFormErrorStatus("");
    }


async function handleLoginform(e){
    e.preventDefault();
    setErrorResponse("");
    if (username == "") {
        setFormErrorStatus("username-error");
        return;
    } else if (password == "") {
        setFormErrorStatus("password-error")
        return;
    }

try {
    const response = await axiosInstance.post('/api/user-login', { Username: username, Password: password });
    if (response.status === 200) {
        let token = localStorage.getItem(username);
        if (token !== null) {
            localStorage.removeItem(username);
            localStorage.setItem(username, JSON.stringify({ token: response.data.token }));
            navigate(`/User-Home/${username}`);
        }
        // localStorage.setItem(username, JSON.stringify({ token: response.data.token }));
        localStorage.setItem(username, JSON.stringify({ token: response.data.token }));
        navigate(`/User-Home/${username}`);
    }

} catch (error) {
    if (error.status === 404) {
        if (error.response.data.username !== undefined) {
            setErrorResponse("UserNotExist");
            return;
        } else if (error.response.data.password !== undefined) {
            setErrorResponse("pass-incorrect");
            return;
        }
    } else if (error.status === 403) {
        setErrorResponse("user-admin");
        return;
    }
}



}


    return (
<>
<div className={styles['login-header']}>
    <h3>Login</h3>
</div>
<div>
<div className={styles['form-container']}>
    <form>
<div className={styles['username-container']}>
    <label>Username:</label>
    <input type="text" required placeholder="username" value={username} onChange={handleUsernameChange}></input>
    {/* error username */}
    {formErrorStatus === 'username-error' && <p className={styles['username-error']}>Username is required</p>}
    {errorResponse === 'UserNotExist' &&  <p className={styles['username-error']}>Username doesn't exist!</p>}
   
</div>
<div className={styles['password-container']}>
    <label>Password:</label>
    <input type="text" required placeholder="password" value={password} onChange={handlePasswordChange}></input>
    {/* error password  */}
    {formErrorStatus === 'password-error' && <p className={styles['password-error']}>Password is required</p>}
    {errorResponse === 'pass-incorrect' &&  <p className={styles['password-error']}>Password is incorrect!!</p>}
</div>
<div className={styles['button-container']}>
    
    <button type="submit" onClick={handleLoginform}>Log in</button>
</div>
    </form>
</div>
<div>
{errorResponse === 'user-admin' && <p>This is an admin account, please use the admin login!</p> }
</div>
</div>

</>);

}


export default Login;