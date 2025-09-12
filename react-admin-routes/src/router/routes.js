import * as React from "react";
import * as ReactDOM from "react-dom";
import {
  createBrowserRouter
} from "react-router-dom";
import App from "../App";
/* root pages */
import Home from "../Pages/HomeComponent";
import Login from "../Pages/LoginComponent";
import Signup from "../Pages/SignupComponent";
import AdminLogin from "../Pages/AdminLoginComponent";


/* user pages  */
import Dashboard from "../Pages/User/DashboardComponent";
import Edit from "../Pages/User/EditComponent";
import UserHome from "../Pages/User/UserHomeComponent";
import ErrorBoundaryUser from "../Pages/User/ErrorBoundaryUser";

/* loaders */
import getUserLoader from "../loaders/users-loaders/GetUserLoader";




const router = createBrowserRouter([{
    path: "/",
    Component: App,
    children: [{
        index: true,
        element: <Home/>
      },
      {
        path: 'login',
        element: <Login/>
      },
      {
        path: 'signup',
        element: <Signup/>
      },
      {
        path: 'admin-login',
        element: <AdminLogin/>
      }
    ]
  },
  {
    path: 'User-Home/:user',
    element: (
    <ErrorBoundaryUser>
    <UserHome/>
    </ErrorBoundaryUser>
    ),
    errorElement:<ErrorBoundaryUser/>,
    children: [{
        index: true,
        loader:getUserLoader,
        element:<Dashboard/>,
      },
      {
        path: 'Edit-User',
        loader:getUserLoader,
        element: <Edit/>
      }, 
      
    ], 
  }

]
);

export default router;

// loader: async ({
//   params
// }) => {
//   return await getUserLoader(params.user);
// }