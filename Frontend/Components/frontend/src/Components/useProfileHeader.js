import { useState } from "react";
import axios  from 'axios';

const useProfileHeader=(()=>{

    const [userdetails,setuserdetails]=useState({});

const getcurrentuserapi=(async()=>{
console.log("submit clicked");
try{
const API_BASE = import.meta?.env?.VITE_API_URL || 'http://localhost:8001';
const response = await axios.get(`${API_BASE}/api/v1/auth/current-user`,
       {
        withCredentials: true,
      }
    )
    console.log("Response:", response);
console.log("Response.data:", response.data);
console.log("User:", response.data.message);
console.log("Username:", response.data.message.username);
setuserdetails(response.data.message);
// setuserdetails(response);
      return userdetails;
}
    catch(error)
    {
console.log("error in fetchin user details",error);
    }
})

return {
    getcurrentuserapi,
    userdetails
}

})

export default useProfileHeader;