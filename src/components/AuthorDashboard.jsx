import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { useAuth } from "../stores/authStore";
import { articleCardClass, articleGrid, articleTitle, cardClass, primaryBtn } from '../styles/common';
import { toast } from 'react-hot-toast';
import axios from 'axios'


function AuthorDashboard() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const logout = useAuth((state) => state.logout)
  const currentUser = useAuth(state => state.currentUser)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    async function getData() {
      try {
        const id = currentUser?._id || currentUser?.userId;
        let res = await axios.get(`https://blogapp-backend-rmdp.onrender.com/author-api/articles/${id}`, { withCredentials: true })
        let articleObj = res.data.payload
        setArticles([...articleObj])
      } catch (err) {
        setError(err)
      }
    }
    getData()
  }, [])

  const onLogout = async () => {
    await logout()
    toast.success("Logout successfully")
    navigate('/login')
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-10">

        <div className='flex justify-space-around mt-[40px]'>
        <h1>Welcome {currentUser.firstName}</h1>

        <img src={currentUser.profileImageUrl} alt="" />
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((obj) => (
            <div key={obj._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition" >
              <h2 className="text-xl font-semibold mb-2"> {obj.title} </h2>
              <p className="text-gray-600 mb-4 line-clamp-3"> {obj.content.slice(0, 12)}... </p>
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-400"> {new Date(obj.updatedAt).toLocaleString()} </p>
                <NavLink to={`/article/${obj._id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" > Read Article </NavLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default AuthorDashboard;