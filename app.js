import express from "express";
import healthCheckRouter from "./src/routes/healthcheck.routes.js";

const app = express()

app.get('/', (req, res) => 
{
  res.send('Hello World')
})

//import routtes to check health 

app.use("/api/v1/healthcheck",healthCheckRouter)

export default app;




