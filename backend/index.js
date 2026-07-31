import express from 'express'
import './config/env.js'
import connectDb from './config/connectDB.js'
import cookieParser from 'cookie-parser'
import authRouter from './route/authRoute.js'
import cors from "cors"
import userRouter from './route/userRoute.js'
import courseRouter from './route/courseRoute.js'
import paymentRouter from './route/paymentRoute.js'
import reviewRouter from './route/reviewRoute.js'


import dns from "dns"
dns.setServers([
    '8.8.8.8',
    '8.8.4.4'
])

// import dns from "dns";

// dns.setServers(["8.8.8.8", "8.8.4.4"]);



const port = process.env.PORT
const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(cors({
   origin:process.env.CLIENT_URL,
   credentials:true
}))



app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/course",courseRouter)
app.use("/api/order",paymentRouter)
app.use("/api/review",reviewRouter)

app.get("/",(req,res)=>{
    res.send("Hello from Server")
})

const startServer = async () => {
    try {
        await connectDb()
        app.listen(port , ()=>{
            console.log(`Server Started on port ${port}`)
        })
    } catch (error) {
        console.error("Server startup aborted because the database is unavailable.")
        process.exit(1)
    }
}

startServer()
