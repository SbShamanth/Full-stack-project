import axios from 'axios';
import ProfileHeader from "./ProfileHeader";
import { useNavigate } from "react-router-dom";


const Dashboard=(()=>{

    const navigate = useNavigate();

const handleclick=(async()=>{
console.log("logout clicked");
try 
{
const API_BASE=import.meta?.env?.VITE_API_URL || "http://localhost:8001";
    const response = await axios.post(
      `${API_BASE}/api/v1/auth/logout`,
      {},
      {
        withCredentials: true,
      }
    );
    console.log(response.data);
    navigate("/register");
  } catch (error) {
    console.log("Error in logging out:", error);
  }
})

return(
<div>

<p>
    WELCOME TO WEB APPLICATION
</p>
<ProfileHeader/>

<div>
    <button onClick={(e)=>handleclick(e)}>
        LOGOUT
    </button>
</div>

</div>
)
})

export default Dashboard;