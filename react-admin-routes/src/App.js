// import logo from './logo.svg';
// import './App.css';
import style from './Styles/App.module.css'
import { Link, Outlet } from "react-router";

function App() {
  return (
    <>
    <title>Home</title>
    <div className="App">
      <header >
        <nav className={style.header}>
      <Link to="/">Home</Link>
      <Link to="login">Login</Link>
      <Link to="signup">Sign up</Link>
      <Link to="admin-login">Admin Login</Link>
        </nav>
      </header>
      <br></br>
      <Outlet></Outlet>
    </div>
    </>
  );
}

export default App;
