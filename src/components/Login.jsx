import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../stores/authStore";
import { errorClass } from "../styles/common";
import { toast } from "react-hot-toast";

export default function Login() {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const login = useAuth((state)=>state.login)
  const isAuthenticated = useAuth(state=>state.isAuthenticated)
  const currentUser = useAuth(state=>state.currentUser)
  const error = useAuth(state=>state.error)
  const navigate = useNavigate()


  const onSubmit = async (userCredObj) => {
    await login(userCredObj)
  };

  useEffect (()=>{
    if (isAuthenticated){
      if (currentUser.role === "USER"){
        toast.success("Login successful")
        navigate("/user-dashboard");
      }
      if (currentUser.role === "AUTHOR"){
        toast.success("Login successful")
        navigate("/author-dashboard");
      }
    }
  },[isAuthenticated,currentUser])

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-2xl p-8 w-full max-w-md border border-white/50" >
        <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-800 tracking-tight"> Welcome Back </h2>
        
        <div className="mb-4 text-center">
          { error ? <p className="text-red-500 font-medium bg-red-50 p-3 rounded-lg text-sm">{error}</p> : null }
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block mb-3 text-sm font-semibold text-gray-700"> Login As </label>
          <div className="flex gap-4">
            <label className="flex-1 flex items-center justify-center gap-2 p-3 border rounded-xl cursor-pointer transition-all hover:bg-gray-50 hover:border-blue-300 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
              <input type="radio" value="USER" className="w-4 h-4 text-blue-600 focus:ring-blue-500" {...register("role", { required:true })} />
              <span className="font-medium text-gray-700">User</span>
            </label>
            <label className="flex-1 flex items-center justify-center gap-2 p-3 border rounded-xl cursor-pointer transition-all hover:bg-gray-50 hover:border-blue-300 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
              <input type="radio" value="AUTHOR" className="w-4 h-4 text-blue-600 focus:ring-blue-500" {...register("role",{ required:true })} />
              <span className="font-medium text-gray-700">Author</span>
            </label>
          </div>
          {errors?.role?.type=="required" && <p className="text-red-500 text-xs mt-2 text-center font-medium"> Please select your role </p>}
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Email Address </label>
          <input type="text" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="you@example.com" {...register("email", { required:true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/})} />
          {errors?.email?.type == "required" && <p className="text-red-500 text-xs mt-1.5 font-medium"> Email is required </p> }
          {errors?.email?.type == "pattern" && <p className="text-red-500 text-xs mt-1.5 font-medium"> Invalid email format </p> }
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Password </label>
          <input type="password" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="••••••••" {...register("password", { required:true })} />
          {errors?.password?.type == "required" && <p className="text-red-500 text-xs mt-1.5 font-medium"> Password is required </p> }
        </div>
        
        <button type="submit" className="w-full mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/30" > Sign In </button>
        <div className="text-center text-sm text-gray-600">
          <p>Don't have an account? <NavLink to="/register" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">Create one</NavLink></p>
        </div>
      </form>
    </div>
  );
}