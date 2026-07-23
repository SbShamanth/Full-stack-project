import { useEffect } from "react";
import useProfileHeader from "./useProfileHeader";

const ProfileHeader=(()=>{
const {getcurrentuserapi,userdetails}=useProfileHeader();

useEffect(()=>{
getcurrentuserapi();
},[])

console.log("userdetails",userdetails.username);

return(
<div>
<p>
    Details of user loggedin
</p>
<p>
    Hey welcome to webpage {userdetails.username}
</p>
</div>
)
})

export default ProfileHeader;