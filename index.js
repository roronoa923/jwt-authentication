require("dotenv/config")
const express = require("express")
const userRoutes = require("./routes/user.routes.js")
const app = express()
app.use(express.json())
PORT= process.env.PORT ?? 5000
app.use("/user",userRoutes)
app.listen(PORT,()=>{
    console.log(`Server started on port: ${PORT}`);  
})