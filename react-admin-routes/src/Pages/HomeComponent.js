import styles from '../Styles/Home.module.css';

function Home(){
return (
<div>
<div>
<div className={styles['about-container']}>
    <h3>About</h3>
</div>
<div className={styles['detail-container']}>
     <p>This project allows you to create a standard user or admin user, if you go to the sign up form inside the sign up.</p>
    <p>If you create a standard user account you can change your username and password.</p>
    <p>if you create a admin account, you must log in into your admin account through the admin log in link.</p>
    <p>As an admin, you can create new accounts, either standard or admin. You can edit existing accounts by changing their password or username.</p>
    <p>You can also delete any existing account as well.</p>
    <p>Enjoy!</p>
</div>
</div>
</div>
);




}

export default Home;