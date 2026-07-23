import useRegister from './useRegister'
import { useNavigate } from "react-router-dom";

const Register = (() => {

  const { formdata, handlechange, handleSubmit,handleresendemail } = useRegister();
    const navigate = useNavigate();

      console.log("registerred data",formdata)
      
const naviagtetologin=(()=>{
navigate("/login");
})

  return (
    <div>
      <div>
<p>
    If you have already registered LOGIN  
</p>

<button onClick={()=>naviagtetologin()}>
    LOGIN
</button>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
          <input
            placeholder='enter_email'
            name='email'
            value={formdata.email}
            onChange={(e) => handlechange(e)}
          />

          <input
            placeholder='enter_password'
            name='password'
            value={formdata.password}
            onChange={(e) => handlechange(e)}
          />

        <input
            placeholder='enter_username'
            name='username'
            value={formdata.username}
            onChange={(e) => handlechange(e)}
          />
          <button type='submit'>
            Submit
          </button>
        </form>
        <div>
          <p>
            If you dont receive any email clcik on resend email button
          </p>
          <button onClick={handleresendemail}>
            RESEND_EMAIL
          </button>
        </div>
      </div>


    </div>
  )
});

export default Register;