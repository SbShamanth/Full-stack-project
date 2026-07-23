import axios from 'axios';
import { useState } from 'react';

const useLogin=(()=>{

const [formData,setFormData]=useState({
    email:'',
    password:''
});

const handlesubmit=(async()=>{
    console.log("submit clicked");
try{
const API_BASE = import.meta?.env?.VITE_API_URL || 'http://localhost:8001';
    const response = await axios.post(`${API_BASE}/api/v1/auth/login`,
        formData,
      {
        withCredentials: true,
      }
    );
    console.log(response.data);
    console.log("loggedinsuer",formData);
    setFormData({
        email:"",
        password:""
    });
    
     return response.data; 
    }
    catch(error){
        console.log("error in loggiingin",error);
        }
    })

const handlechange=((e)=>
    {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    })

    return {
        // handlechange,
        handlesubmit,
        handlechange,
        formData
    }
})
export default useLogin;