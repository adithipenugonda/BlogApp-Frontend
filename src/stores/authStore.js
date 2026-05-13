import { create } from 'zustand'
import axios from 'axios'

export const useAuth = create((set)=>({
    currentUser:null,
    loading:false,
    isAuthenticated :false,
    error:null,
    checkAuth:async()=>{
        try {
            set({loading:true,error:null})
            let res =await axios.get("https://blogapp-backend-rmdp.onrender.com/common-api/check-auth",{withCredentials:true})
            res=res.data
            set({
                loading:false,
                isAuthenticated:true,
                withCredentials: true,
                currentUser:res.payload
            });
        } catch (err) {
            console.log(err)
            set({
                loading:false,
                isAuthenticated:false,
                currentUser:null
            })
        }
    },

    login : async (userCredWithRole) => {
        const {role, ...userCredObj} = userCredWithRole;
        try {
            //set loading true and error null
            set({loading:true,error:null})
            //make api call
            let res = await axios.post("https://blogapp-backend-rmdp.onrender.com/common-api/login",userCredObj,{withCredentials:true})
            res=res.data
            //update state
            set({
                loading:false,
                isAuthenticated:true,
                withCredentials: true,
                currentUser:res.payload
            });

        } catch (err) {
            console.log(err)
            set({
                loading:false,
                isAuthenticated:false,
                currentUser:null,
                error:err.response?.data?.error || "Login failed"
            })
        }
    },
    
    logout :async ()=>{
      try {
        set({loading:true,error:null})
        let res =await axios.get("https://blogapp-backend-rmdp.onrender.com/common-api/logout",{withCredentials:true})
        res=res.data
        console.log(res)
        set({
            loading:false,
            isAuthenticated:false,
            currentUser:null
        });
      } 
			catch (err) {
				console.log(err)
            set({
              loading:false,
              isAuthenticated:false,
              currentUser:null,
              error:err.response?.data?.error || "Logout failed"
            });
      }
    },
}));



