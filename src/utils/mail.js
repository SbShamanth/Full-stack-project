import Mailgen from "mailgen";
import nodemailer from "nodemailer"

const emailverificationMailgencontent=(username,verifictaionurl)=>{
return {
    body:
    {
        name:username,
        intro:"Welcome to our app",
    action:{
        instructions:"To verify your email please click on following button",
    button:{
color:"#22BC66",
text:"verify your email",
link:verifictaionurl
    },
    outro:"need any hep reply to this email"
}
}
}}

const forgotPasswordMailgencontent=(username,passwordreseturl)=>{
return {
    body:
    {
        name:username,
        intro:"This email is to reset your password",
    action:{
        instructions:"To reset your password please click on following button",
    button:{
color:"#09f06d",
text:"reset password",
link:passwordreseturl
    },
    outro:"need any hep reply to this email"
}
}
}}
//above 2 functns is for prepar mail what to send 
const sendMail=async (options)=>{
 const mailgenerator=new Mailgen({
    theme:"default",
    product:{
        name:"Task Manager",
        link:"https://taskmanagelink.com"
    }
  })  
const emaiTextual=mailgenerator.generatePlaintext(options.mailgenContent)

const emailHtml=mailgenerator.generate(options.mailgenContent)

const transporter=nodemailer.createTransport({
    host:process.env.MAILSTRAP_SMTP_HOST,
    port:process.env.MAILSTRAP_SMTP_PORT,
    auth:{
        user:process.env.MAILSTRAP_SMTP_USERS,
        pass:process.env.MAILSTRAP_SMTP_PASS
    }
})
const mail={
    from:"mail.taskmanager@gmail.com",
    to:options.email,
    subject:options.subject,
    text:emaiTextual,
    html:emailHtml
}
try{  
    await transporter.sendMail(mail)
}
catch(error){
console.log("email error",error);
}}
// const mail={
//     from:"mail.taskmanager@gmail.com",
//     to:options,
//     subject:options.subject,
//     text:emaiTextual,
//     html:emailHtml
// }

// try{  
//     await transporter.Sendmail(mail)
// }
// catch(error){
// console.log("email error",error);
// }

export {
    emailverificationMailgencontent,
    forgotPasswordMailgencontent,
    sendMail
}
