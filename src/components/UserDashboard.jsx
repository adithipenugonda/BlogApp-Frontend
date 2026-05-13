import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../stores/authStore";
import axios from "axios";
import { toast } from "react-hot-toast";

function UserDashboard() {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const logout = useAuth((state) => state.logout);
  const navigate = useNavigate();

  useEffect(() => {

    async function getData() {

      setLoading(true);

      try {

        const res = await axios.get(
          "https://blogapp-backend-rmdp.onrender.com/user-api/articles",
          { withCredentials: true }
        );

        setArticles(res.data.payload);

      } catch (err) {

        setError(err);

      } finally {

        setLoading(false);

      }
    }

    getData();

  }, []);

  const onLogout = async () => {
    await logout();
    toast.success("Logout successfully");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-lg">Failed to load articles</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">Articles</h1>

        <button
          className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
          onClick={onLogout}
        >
          Logout
        </button>

      </div>

      {/* Empty State */}
      {articles.length === 0 ? (

        <p className="text-gray-500">No articles available</p>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {articles.map((obj) => (

            <div
              key={obj._id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-[1.02] transition"
            >

              <h2 className="text-xl font-semibold mb-2">
                {obj.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {obj.content.slice(0, 120)}...
              </p>

              <div className="flex justify-between items-center">

                <p className="text-sm text-gray-400">
                  {new Date(obj.updatedAt).toLocaleString()}
                </p>

                <NavLink
                  to={`/article/${obj._id}`}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Read Article
                </NavLink>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default UserDashboard;