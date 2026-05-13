import React from 'react'
import { createBrowserRouter,NavLink,RouterProvider } from 'react-router'
import { Toaster } from 'react-hot-toast'

import Register from './components/Register'
import Login from './components/Login'
import AddArticle from './components/AddArticle'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import UserDashboard from './components/UserDashboard'
import AuthorDashboard from './components/AuthorDashboard'
import AdminDashboard from './components/AdminDashboard'
import ArticleById from './components/ArticleById'
import ProtectedRoute from './components/ProtectedRoute'
import Unauthorized from './components/Unauthorised'

function App() {
  
  const routerObj=createBrowserRouter([
    {
      path:"/",
      element:<RootLayout />,
      children:[
        {
          path:"",
          element:<Home />
        },
        {
          path:"/register",
          element:<Register />
        },
        {
          path:"/login",
          element:<Login />
        },
        {
          path:"/add-article",
          element:<AddArticle />
        },
        {
          path: "/user-dashboard",
          element:
            <ProtectedRoute allowedRoles={['USER']}>
              <UserDashboard />
            </ProtectedRoute>
        },
        {
          path: "/admin-dashboard",
          element:
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
        },
        {
          path: "/author-dashboard",
          element:
            <ProtectedRoute allowedRoles={['AUTHOR']}>
              <AuthorDashboard />
            </ProtectedRoute>
        },
        {
          path:`/article/:id`,
          element:<ArticleById  />
        },
        {
          path: '/unauthorized',
          element: <Unauthorized />
        },
      ]
    },
    {
      path: "*",
      element: <NavLink to='/' className='m-5 text-3xl text-blue-800'>return to home</NavLink>
    }
  ])

  return (<>
    <Toaster
      position="top-right"
      reverseOrder={false}
    />
    <RouterProvider router={routerObj} />

  </>)
}

export default App