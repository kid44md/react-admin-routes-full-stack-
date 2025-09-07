import { useState } from 'react';
import styles from '../Styles/signup.module.css';


function Signup(){
    
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    
    
    
    
    
    
    
    return (
<>
<div>
<div className={styles['form-container']}>
    <form>
<div className={styles['username-container']}>
    <label>Username:</label>
    <input type="text" placeholder="username" ></input>
    {/* error username */}
</div>
<div className={styles['password-container']}>
    <label>Password:</label>
    <input type="text" placeholder="password"></input>
    {/* error password  */}
</div>
<div className={styles['admin-container']}>
    <label>Admin:</label>
    <input type="checkbox" defaultChecked={isAdmin}></input>
</div>
<div className={styles['button-container']}>
    <button type="submit">Submit</button>
</div>
    </form>
</div>
</div>
</>
    );
}







export default Signup;