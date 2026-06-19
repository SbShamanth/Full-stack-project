import mongoose,{ Schema }  from "mongoose";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema=new Schema({
    avatar:
    {
        type:
        {
            url:String,
            localpath:String
        },
        default:
        {
            url:"https://placehold.co/200x200",
            localpath:""
        }
    },
    username:{
     type:String,
     required:true,
     unique:true,
     trim:true,
     index:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        index:true
    },
    fullname:{
         type:String,
         trim:true
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    refreshtoken:{
        type:String,
    },
    forgotpasswordtoken:{
        type:String,
    },
   forgotpasswordexpirey:{
        type:Date,
         },
       emailverificationtoken:{
        type:String,
             },
       emailverifictaionexpirey:{
    type:Date,
             },
},
{
timestamps:true,
},)

userSchema.pre("save",async function(next)
{
    if(!this.isModified("password"))
        return next();
this.password=await bcrypt.hash(this.password,10)
next();
})

userSchema.methods.isPasswordCorrect=async function(password)
{
    return await bcrypt.compare(password,this.password);
}  

userSchema.methods.generateAccessToken=function()
{
return jwt.sign({
    _id:this._id,
    email:this._email,
    username:this._password
},
process.env.ACCESS_TOKEN_SECRET,
{
expiresIn:process.env.ACCESS_TOKEN_EXPIRY
})
} 

userSchema.methods.generateRefreshToken=function()
{
return jwt.sign({
    _id:this._id,
    email:this.email,
    username:this.username
},
process.env.REFRESH_TOKEN_SECRET,
{expiresIn:process.env.REFRESH_TOKEN_EXPIRY}
)
}

userSchema.methods.generateTemporaryToken=function()
{
const unHashedToken=crypto.randomBytes(20).toString("hex")
const hashedToken=crypto
.createHash('sha256')
.update(unHashedToken)
.digest("hex")

const tokenExpiry=Date.now()+(20*60*1000) //20mins
return {unHashedToken,hashedToken,tokenExpiry}
}

export const User=mongoose.model("User",userSchema)

