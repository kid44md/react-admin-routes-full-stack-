import styles from '../Styles/signup.module.css'
function ErrorSignup({Message}){
    if (Message !== null) {
        return (
            <div className={styles['error-response']}>
                {Message}
            </div>
        );
    }
}


export default ErrorSignup;