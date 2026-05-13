import React, { useEffect } from 'react'
import Header from './Header'
import { Outlet } from 'react-router'
import Footer from './Footer'
import { useAuth } from '../stores/authStore'

function RootLayout() {

  const checkAuth = useAuth((state)=>state.checkAuth)
  const loading = useAuth((state)=>state.loading)

  useEffect(() => {
    checkAuth()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
        <Header />
        <div className=''>
            <Outlet />
        </div>
        <Footer />
    </div>
  )
}

export default RootLayout