import { NavLink } from "react-router"
import { useAuth } from "../stores/authStore"

function Header() {

  const isAuthenticated = useAuth((state) => state.isAuthenticated)
  const logout = useAuth((state) => state.logout)
  const currentUser = useAuth((state)=>state.currentUser)

  return (
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-md border-b border-gray-200/50 z-50 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center">
            <NavLink to="/" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tighter">
              BlogApp<span className="text-blue-500">.</span>
            </NavLink>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6">

            {isAuthenticated ? (
              <>
                 <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
                  Hi, {currentUser.firstName || currentUser.name || "User"}
                </span>

                {currentUser.role === "USER" && (
                  <NavLink
                    to="/user-dashboard"
                    className= {({isActive})=>isActive? "text-sm font-bold text-white bg-gray-900 px-4 py-2 rounded-lg shadow-md" : "text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors"}
                  >
                    Dashboard
                  </NavLink>
                )}

                {currentUser.role === "AUTHOR" && (
                  <>
                    <NavLink
                      to="/author-dashboard"
                      className= {({isActive})=>isActive? "text-sm font-bold text-white bg-gray-900 px-4 py-2 rounded-lg shadow-md" : "text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors"}
                    >
                      Dashboard
                    </NavLink>
                    <NavLink 
                      to="add-article"
                      className= {({isActive})=>isActive? "text-sm font-bold text-white bg-blue-600 px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition" : "text-sm font-semibold text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg transition-colors"} 
                    >
                      Write Article
                    </NavLink>
                  </>
                )}

                {currentUser.role === "ADMIN" && (
                  <NavLink
                    to="/admin-dashboard"
                     className= {({isActive})=>isActive? "text-sm font-bold text-white bg-gray-900 px-4 py-2 rounded-lg shadow-md" : "text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors"}
                  >
                    Admin Area
                  </NavLink>
                )}

                <button 
                  onClick={logout}
                  className="text-sm font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 hover:text-red-700 px-4 py-2 rounded-lg transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="login"
                  className={({isActive}) =>
                    isActive
                      ? "text-sm font-bold text-white bg-gray-900 px-5 py-2.5 rounded-xl shadow-md"
                      : "text-sm font-semibold text-gray-600 hover:bg-gray-100 hover:text-gray-900 px-5 py-2.5 rounded-xl transition-all"
                  }
                >
                  Sign In
                </NavLink>

                <NavLink
                  to="register"
                  className={({isActive}) =>
                    isActive
                      ? "text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 rounded-xl shadow-md"
                      : "text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 px-5 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/20"
                  }
                >
                  Get Started
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header