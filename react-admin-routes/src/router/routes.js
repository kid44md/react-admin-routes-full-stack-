import * as React from "react";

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

/* admin pages */
import AdminHome from "../Pages/admin/AdminHomeComponent";
import AdminDashboard from "../Pages/admin/AdminDashboardComponent";
import AdminEdit from "../Pages/admin/AdminEditComponent";
import AdminAllUsers from "../Pages/admin/AdminGetAllUsersComponent";
import ErrorBoundaryAdmin from "../Pages/admin/ErrorBoundaryAdmin";


/* loaders */
import getUserLoader from "../loaders/users-loaders/GetUserLoader";
import getAdminUserLoader from "../loaders/Admin-loaders/GetAdminUserLoader";
import getAllUsersLoader from "../loaders/Admin-loaders/getAllUsersLoader";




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
    element: 
    <UserHome/>,//renders if no error 
    errorElement:<ErrorBoundaryUser/>,//renders if there is an error from any of the loader belowe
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
  }, 
  {
    path: 'Admin-Home/:admin',
    element: <AdminHome />,
    errorElement: <ErrorBoundaryAdmin />,
    children: [
      {
        index: true, 
        loader: getAdminUserLoader, 
        element: <AdminDashboard />//home page
      },
      {
        path: 'Edit-Admin', 
        loader: getAdminUserLoader, element: <AdminEdit />//edit the admin information
      },
      {
        path: 'all-users', 
        loader:getAllUsersLoader, 
        element: <AdminAllUsers />//get all of the user info
      }, 
    // {
    //   path:'admin-edit-user', element:<AdminEditUser/>//edit the specific user selected
    // }
  ]
  }


]
);

export default router;

// loader: async ({
//   params
// }) => {
//   return await getUserLoader(params.user);
// }