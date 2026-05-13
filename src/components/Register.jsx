import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { NavLink,useNavigate } from "react-router";
import axios from 'axios'
import {errorClass, loadingClass} from '../styles/common.js'


export default function Register() {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);  
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)

  const onSubmit = async (newUser) => {
    setLoading(true);
		// Create form data object
    const formData = new FormData();
    //get user object
    let { role, profileImageUrl, ...userObj } = newUser;
		
    //add all fields except profilePic to FormData object
    Object.keys(userObj).forEach((key) => {
    	formData.append(key, userObj[key]);
  	});
    // add profilePic to Formdata object
    formData.append("profileImageUrl", profileImageUrl[0]);
    try {
      if (role === "USER"){
        // make request to user-api
        let resObj = await axios.post("https://blogapp-backend-rmdp.onrender.com/user-api/users",formData)
        let res = resObj.data;
        navigate('/login')
      }
      if (role === "AUTHOR"){
        // make request to author-api
        let {role,...userObj} = newUser;
        // make request to user-api
        let resObj = await axios.post("https://blogapp-backend-rmdp.onrender.com/author-api/users",formData)
        let res = resObj.data;
        navigate('/login')
      }
    } catch (err) {
			console.log(err)
      setError(err.response?.data?.error || "Registration failed")
    }
    finally{
      setLoading(false)
    }

  };

  const onSelectImage =(e) => {
    //get image file
    const file = e.target.files[0];
    // validation for image format
    if (file) {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        setError("Only JPG or PNG allowed");
        return;
      }
      //validation for file size
      if (file.size > 2 * 1024 * 1024) {
        setError("File size must be less than 2MB");
        return;
      }
      //Converts file → temporary browser URL(create preview URL)
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);
      setError(null);
    }
  }

	useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);
    
  if (loading === true){
    return <p className={loadingClass}></p>
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 select-none mt-16 pb-12">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-2xl p-8 w-full max-w-lg border border-white/50">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-800 tracking-tight"> Create Account </h2>
        
        <div className="mb-4 text-center">
          { error ? <p className="text-red-500 font-medium bg-red-50 p-3 rounded-lg text-sm">{error}</p> : null }
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block mb-3 text-sm font-semibold text-gray-700"> Register As </label>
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

        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* First Name */}
          <div>
            <label className="block mb-1.5 text-sm font-semibold text-gray-700"> First Name </label>
            <input type="text" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="John" {...register("firstName", { required:true, minLength:2})} />
            { errors?.firstName?.type=="required" && <p className="text-red-500 text-xs mt-1.5 font-medium">First name required</p> }
            {errors?.firstName?.type == "minLength" && <p className="text-red-500 text-xs mt-1.5 font-medium">At least 2 chars</p>}
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Last Name </label>
            <input type="text" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="Doe" {...register("lastName")}/>
          </div>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Email Address </label>
          <input type="text" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="john@example.com" {...register("email", { required:true, pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})} />
          { errors?.email?.type=="required" && <p className="text-red-500 text-xs mt-1.5 font-medium">Email is required</p> }
          { errors?.email?.type=="pattern" && <p className="text-red-500 text-xs mt-1.5 font-medium">Invalid email address</p> }
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Password </label>
          <input type="password" className="w-full border-gray-200 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-gray-50/50" placeholder="••••••••" {...register("password", { required:true, minLength:6 })} />
          {errors?.password?.type =="required" && <p className="text-red-500 text-xs mt-1.5 font-medium"> Password is required </p> }
          {errors?.password?.type =="minLength" && <p className="text-red-500 text-xs mt-1.5 font-medium"> Must be at least 6 chars </p> }
        </div>

        {/* Profile Picture */}
        <div className="mb-8">
          <label className="block mb-1.5 text-sm font-semibold text-gray-700"> Profile Picture </label>
          <input type="file" accept="image/png, image/jpeg" className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer border-gray-200 border rounded-xl bg-gray-50/50 transition-all" {...register("profileImageUrl")} onChange={onSelectImage}/>
          {preview && (
            <div className="mt-4 flex justify-center">
              <img
                  src={preview}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-lg"
              />
            </div>
          )}
        </div>

        <button type="submit" className="w-full mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/30"> Register </button>
        <div className="text-center text-sm text-gray-600">
          <p>Already have an account? <NavLink to="/login" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">Sign in</NavLink></p>
        </div>
      </form>
    </div>
  );
}