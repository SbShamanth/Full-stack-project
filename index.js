import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./src/db/index.js";

dotenv.config({
    path:"./.env"
});
    
const port=process.env.PORT||3000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
connectDB()
.then(()=>{
console.log("app is connected to db")
})
.catch(error => 
{
    console.error("Error connecting to database:", error);
});

//index file is only used for starting the server and loading environment variables. All the routes and other logic will be in app.js
//also helps in testing wheter the server is running or not without worrying about the routes and other logic.
//the routes defined in app.js will be loaded when we import app in index.js and start the server untill and unless server is running we will not be able to access the routes defined in app.js
