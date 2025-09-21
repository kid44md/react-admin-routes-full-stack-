import { useState } from 'react';
import styles from '../../Styles/admin pages/AdminAddUser.module.css';
import { AdminAPI } from '../../Services/AdminAPIServices/adminAPIClass';
import { Link, useNavigate, useParams } from 'react-router';
import { CustomError } from '../../loaders/customError';

function AdminAddUser(){
    const params = useParams();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [formErrorStatus, setFormErrorStatus] = useState("");
    const [errorResponse, setErrorResponse] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [isTokenNotSet, setIsTokenNotSet] = useState(false);
    const[isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();
    const adminAPI = new AdminAPI();
    function handleUsernameChange(e) {
        setUsername(e.target.value);
        setFormErrorStatus("")
        setErrorResponse("");
    }

    function handlePasswordChange(e) {
        setPassword(e.target.value);
        setFormErrorStatus("");
    }

    function handleAdminChange(e) {
        setIsAdmin(e.target.checked);
    }

    async function handleAddNewUser(e) {
        e.preventDefault();
        if (username === "") {
            setFormErrorStatus("username-error");
            return;
        } else if (password === "") {
            setFormErrorStatus("password-error")
            return;
        }

        try {
            let parseToken = JSON.parse(localStorage.getItem(params.admin));
            if (parseToken === null) {
                throw new CustomError(400, "Unexpected Error");
            }
            adminAPI.setToken(parseToken.token);
            const response = await adminAPI.AddNewUser(params.admin, username, password, isAdmin);
            if (response.status === 200) {
                 setIsSuccess(true);
                setTimeout(() => {
                    navigate('../all-users');
                }, 2000);
            }
        } catch (error) {
            console.log(error);
            if (error.status === 400) {
                setErrorResponse("User_Exist");
            } else if (error.status === 403) {
                setErrorResponse("unauthorized");
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else if (error.statusCode === 400) {
                setIsTokenNotSet(true);
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            }
        }

    }

    return (
<>
<div style={{textAlign:"center"}}>
    <h3>Add New User</h3>
</div>
<div>
<div className={styles['form-container']}>
    <form>
<div className={styles['username-container']}>
    <label>Username:</label>
    <input type="text" required placeholder="username" value={username} onChange={handleUsernameChange}></input>
    {/* error username */}
    {formErrorStatus === 'username-error' && <p className={styles['username-error']}>Username is required</p>}
   {errorResponse === "User_Exist" && <p className={styles['username-error']}>Username Already Exist!</p>}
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
    <button type="submit" onClick={handleAddNewUser}>Sign Up</button>
</div>
    </form>
</div>
<br></br>
</div>

{errorResponse === "unauthorized" &&
<div>
    <p> Unauthorized Access! You're being redirected!</p>
</div>
}
{isSuccess && <p style={{color:"green"}}>Add New User is a Success redirect to the previous page in 2 seconds</p>}
{isTokenNotSet && <p style={{color:"red"}}>Unexpected Error, you will be redirected back to the login screen in 2 seconds <Link to={{pathname:'/admin-login'}}>Log in</Link> </p>}

</>
    );
}

export default AdminAddUser;