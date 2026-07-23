import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { Apierror } from "../utils/api-error.js";
import jwt from 'jsonwebtoken';

export const verifyjwt=asyncHandler(async(req,res,next)=>
{
const token=req.cookies?.accesstoken

console.log("Cookies:", req.cookies);
console.log("Access Token:", req.cookies?.accessToken);

 if(!token)
 {
throw new Apierror(401,'unauthroized')
 }

 try{
  const decodedtoken=jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
  const user=await User.findById(decodedtoken?._id).select(
"-password -refreshtoken -emailverificationtoken -emailverifictaionexpirey"
  )
  if(!user)
{
    throw new Apierror(401,"invalid data")
}
req.user=user
next();
}

 catch(error)
 {
    throw new Apierror(401,"invalid accesstoken data")
 }

})
