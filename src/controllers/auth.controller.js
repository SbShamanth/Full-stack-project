import { User } from '../models/user.models.js'
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";
import { Apierror } from '../utils/api-error.js';
import {emailverificationMailgencontent, sendMail,forgotPasswordMailgencontent} from '../utils/mail.js';
import jwt from 'jsonwebtoken'

const generateAccessRefreshToken=async(userId)=>
{
try{
const user=await User.findById(userId)
const accesstoken=user.generateAccessToken();
const refreshtoken=user.generateRefreshToken();

user.refreshtoken=refreshtoken //refreshtoken generated is going to db
await user.save({validateBeforeSave:false})
return{
    accesstoken,
    refreshtoken
}
    }
    catch(error)
    {
    throw new Apierror(500, "something went wrong");
    }
}

const registerUser=asyncHandler(async(req,res)=>{
const {username,password,role,email}=req.body

const existedUser=await User.findOne({
    $or:[{username},{email}]
})
if(existedUser)
{
    throw new Error("user already exists/usernameor email is same")
}

const user =await User.create({
    email,
    password,
    role,
    username,
    isEmailVerified:false
})

const {unHashedToken,hashedToken,tokenExpiry}=user.generateTemporaryToken();

user.emailverificationtoken=hashedToken;
user.emailverifictaionexpirey=tokenExpiry;

await user.save({validateBeforeSave:false})

// await sendMail({
//     email:user?.email,
//     subject:"please verify your email",
//     mailgenContent:emailverificationMailgencontent(
//         user.username,
//         `${req.protocol}://${req.get("host")}/api/v1/users/
//         verify-email/${unHashedToken} 
//          `
//     )
// })
await sendMail({
  email: user.email,
  subject: "Please verify your email",
  mailgenContent: emailverificationMailgencontent(
    user.username,
    `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unHashedToken}`
  )
})

const createdUser=await User.findById(user._id).select("-password -refreshtoken -emailverificationtoken -emailverifictaionexpirey")

if(!createdUser)
{
    throw new Apierror("error in creating user");
}
return res
.status(201)
.json(
    new ApiResponse
     (
        200,
        {user:createdUser},
        "User registeration successfully"
    )
  )
})

const Login=asyncHandler(async(req,res)=>{
const {email,password}=req.body
if(!email)
{
    throw new Apierror ("email is required"); 
}
const user=await User.findOne({email})
if(!user)
{
    throw new Apierror (400,"user does not exists")
}
const isPasswordValid=await user.isPasswordCorrect(password);
if(!isPasswordValid)
{
    throw new Apierror('passord is not valid');
}
  const {accesstoken,refreshtoken} = await generateAccessRefreshToken(user._id)

const loggedinuser=await User.findById(user._id).select("-password -refreshtoken -emailverificationtoken -emailverifictaionexpirey")

if(!loggedinuser)
{
    throw new Apierror("error in creating user");
}

const options={
httpOnly:true,
secure:false
}

return res.status(200)
.cookie("accesstoken",accesstoken,options)
.cookie("refreshtoken",refreshtoken,options)
.json(
    new ApiResponse(
        200,
        {
user:loggedinuser,
accesstoken,
refreshtoken
        }
    )
)
})

const logout=asyncHandler(async(req,res)=>{
await User.findByIdAndUpdate(
    req.user._id,
    {
        $set:{
            refreshtoken:"",
        },
    },
    {
        new:true
    }
)

const options={
    httpOnly:true,
    secure:true
}

return res
.status(200)
.clearCookie("accesstoken",options)
.clearCookie("refreshtoken",options)
.json(
    new ApiResponse(200,
        {},
        "User logged out sucfly"
    )
)
})

const getcurrentuser=asyncHandler(async(req,res)=>
// router.get("/current-user", verifyJWT, getCurrentUser); here req contains the informatn based on the uer detil wil be fetched
{      
return res
.status(200)
.json(
    new ApiResponse(
        200,
        req.user,
        "current user data has been fetched"
    )
)
})

const verifyemail=asyncHandler(async(req,res)=>
//when the user cliks on the link present in email,that link contains token and that token has to be passed as requests to this verifyemail api.
//untill n unless the user click on any link or make any request the req objct will b empty 
//that link token will be sent as request to this api reqobject
{
const {verifictaiontoken}=req.params
if(!verifictaiontoken)
{
    throw new Apierror('no token')
}
let hashedtoken=crypto
.createhash("sha256")
.update(verifictaiontoken)
.digest("hex")

const user=await User.findOne({
    emailverificationtoken:hashedtoken,
    emailverifictaionexpirey:{
        $gt:Date.now()
    }
})
if(!user)
{
throw new Apierror("user password may be expired or user not found");
}
user.isEmailVerified=true;
await user.save({validateBeforeSave:false})

return res
.status(200)
.json( new ApiResponse
(
    200,
    {
        isEmailVerified:true
    },
   "users email is verified"
))
})

const resendEmailVerification = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user?._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    if (user.isEmailVerified) {
        throw new ApiError(400, "User email is already verified");
    }

    const { unHashedToken, hashedToken, tokenExpiry } =
        user.generateTemporaryToken();

    user.emailverificationtoken = hashedToken;
    user.emailverifictaionexpirey = tokenExpiry;

    await user.save({ validateBeforeSave: false });

    await sendMail({
        email: user.email,
        subject: "Please verify your email",
        mailgenContent: emailverificationMailgencontent(
            user.username,
            `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unHashedToken}`
        ),
    });

    return res.status(200).json(
        new ApiResponse(200, {}, "Verification email sent successfully")
    );
});

const refreshaccesstoken = asyncHandler(async (req, res) => {
const incomingrefreshtoken=req.cookies.refreshtoken;
if(!incomingrefreshtoken)
{
    throw new Apierror("unauthprised access");
}
try{
let decodedtoken=jwt.verify(
    incomingrefreshtoken,
process.env.REFRESH_TOKEN_SECRET)

const user=await User.findById(decodedtoken._id)
if(!user)
{
    throw new Apierror("user does not hv token or unable to fetch token")
}

if(incomingrefreshtoken!==user.refreshtoken)
{
  throw new Apierror("user's token has expired")
}
const options={
    httpOnly:true,
    secure:true
}
const {refreshtoken,accesstoken}=await generateAccessRefreshToken(user._id) 
user.refreshtoken=newRefreshtoken
await user.save()

return res
.status(200)
.accesstoken("accesstoken",accesstoken,options)
.refreshtoken("refreshtokennew",refreshtoken,options)
.json(
    200,
    {accesstoken,refreshtoken:newRefreshtoken},
    new ApiResponse(
        "new refreshtoken has been stored "
    ))}
catch{
console.log("error in refreshin token");
}
})

const forgotpassword=asyncHandler(async(req,res)=>{

   const {email}=req.body()
   const user= await User.findOne({email})
   if(!user)
   {
    throw new Apierror("user does not has emailid");
   }
const {unHashedToken,hashedToken,tokenExpiry}=user.generateTemporaryToken()

user.forgotpasswordtoken=hashedToken;
user.forgotpasswordexpirey=tokenExpiry;

await user.save({validateBeforeSave:false})

await sendMail({
    email:user?.email,
    subject:"please change password",
    mailgenContent:forgotPasswordMailgencontent(
        user.username,
        // `${req.protocol}://${req.get("host")}/api/v1/users/
        // verify-email/${unHashedToken} 
        //  `
        `${process.env.FORGOT_PASSWORD_REDIRECT_URL}/${unHashedToken}`
    )
}) 
return res
.status(200)
.json(
    new ApiResponse(
        200,
        {},
        "forgot password email has been sent"
    )
) 

})

export {
    registerUser,
    Login,
    getcurrentuser,
    verifyemail,
    resendEmailVerification,
    refreshaccesstoken,
    forgotpassword,
    logout
}



