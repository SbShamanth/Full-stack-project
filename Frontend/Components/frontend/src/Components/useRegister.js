import {useState} from 'react'
import axios from "axios";


const useRegister=(()=>{
const [formdata,setformdata]=useState({
    username:'',
    email:'',
    password:''
})  

const handlechange=((e)=>{
    setformdata({
        ...formdata,
[e.target.name]:e.target.value
    })
})

const handleSubmit=(async()=>{
console.log("submit clicked");
try{
    const API_BASE = import.meta?.env?.VITE_API_URL || 'http://localhost:8001';
    const response = await axios.post(`${API_BASE}/api/v1/auth/register`,
        formdata,
      {
        withCredentials: true,
      }
    );
    console.log(response.data);
    console.log("registerredusers",formdata);
    setformdata("");
}
 catch (error) {
  console.log(error.response?.data);
  }
})

const handleresendemail=(async()=>{
    console.log("submit clicked");
try{
 const API_BASE =
      import.meta?.env?.VITE_API_URL || "http://localhost:8001";

 const response = await axios.post(`${API_BASE}/api/v1/users/resend-verification-email`,
    {
        email: formdata.email,
    }
    );
    return {
        response
    }
}
catch(error){
console.log("error in resending email",error);
}
})

return {formdata,setformdata,handlechange,handleSubmit,handleresendemail}

})
export default useRegister;