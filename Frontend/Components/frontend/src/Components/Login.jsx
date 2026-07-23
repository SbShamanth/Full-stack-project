import useLogin from "./useLogin";
import { useNavigate } from "react-router-dom";

const Login=(()=>{

const {handlesubmit,handlechange,formData}=useLogin();
    const navigate = useNavigate();

const loginfunction=(async()=>{
try{
const response=await handlesubmit();
if(response)
{
console.log("Navigating...");
navigate("/dashboard");
}
    }
    catch(error)
    {
        console.log("error in logging in",error)
    }
})


return (
<div>
<div>
<input
placeholder="enter_email"
name="email"
onChange={(e)=>handlechange(e)}
value={formData.email}
/>

<input
placeholder="enter_password"
name='password'
onChange={(e)=>handlechange(e)}
value={formData.password}
/>

<button onClick={loginfunction}>
Submit
</button>

</div>
</div>

)
})

export default Login;