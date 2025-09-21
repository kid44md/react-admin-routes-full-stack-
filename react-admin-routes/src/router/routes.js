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
import AdminEditUser from "../Pages/admin/adminEditUserComponent";
import ErrorBoundaryGetUser from "../Pages/admin/ErrorBoundGetUser";
import AdminAddUser from "../Pages/admin/AdminAddUserComponent";

/* loaders */
import getUserLoader from "../loaders/users-loaders/GetUserLoader";
import getAdminUserLoader from "../loaders/Admin-loaders/GetAdminUserLoader";
import getAllUsersLoader from "../loaders/Admin-loaders/getAllUsersLoader";
import GetSingleUser from "../loaders/Admin-loaders/GetSingleUserLoader";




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
        /* 
        admin-home/admin-name/edit-admin -> relative admin-home
        */
        loader: getAdminUserLoader, element: <AdminEdit />//edit the admin information
      },
      {
        path: 'all-users', 
        /* 
         admin-home/admin-name/all-user -> relative to admin-home
        */
        loader:getAllUsersLoader, 
        element: <AdminAllUsers />//get all of the user info
        //include another error handler that prompts the user to refresh the page or the page is getting refreshed
      }, 
    {
      path:'Edit-User/:id',   
      /* 
      
       admin-home/admin-name/all-user/edit-user/id -> relative to the all-user page because the link to the edit-user
       is inside the all-user page.
       we to need to properly enter admin-home/admin-name/edit-user/:id to get this desire route
      
      */
      loader:GetSingleUser,
      element:<AdminEditUser/>,//edit the specific user selected
      errorElement:<ErrorBoundaryGetUser/>
    },
    {
    path:'add-new-user', 
    element:<AdminAddUser/>
    }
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