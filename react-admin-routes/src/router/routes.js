import * as React from "react";
import * as ReactDOM from "react-dom";
import {createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../Pages/HomeComponent";
import Login from "../Pages/LoginComponent";
import Signup from "../Pages/SignupComponent";
import AdminLogin from "../Pages/AdminLoginComponent";
import ProtectedUser from "../Pages/User/ProtectedUser";
import Dashboard from "../Pages/User/DashboardComponent";
import Settings from "../Pages/User/SettingComponent";
import UserHome from "../Pages/User/UserHomeComponent";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[
        {index: true, Component:Home}, 
        {path:'login', Component:Login},
        {path:'signup', Component:Signup},
        {path:'admin-login', Component:AdminLogin}
]
  },
  {
    path:'User-Home/:user', 
    Component:UserHome, 
    children:[
      {index:true, Component:Dashboard},
      {path:'settings', Component:Settings}
    ]
  }
  
]);

export default router;