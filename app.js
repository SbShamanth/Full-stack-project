import express from "express";
import healthCheckRouter from "./src/routes/healthcheck.routes.js";
import authrouter from './src/routes/auth.routes.js';
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // React frontend URL
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());


app.get('/', (req, res) => 
{
  res.send('Hello World')
})
//import routtes to check health 
app.use("/api/v1/healthcheck",healthCheckRouter)
app.use("/api/v1/auth",authrouter)




export default app;




