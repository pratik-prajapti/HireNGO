import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
import MongoSanitize from 'express-mongo-sanitize'
import connectDB from './Database/db.js'
import jobRoutes from './Routes/jobRoutes.js'
dotenv.config()
const app = express()
const port = process.env.PORT
const alowedOrigins =(process.env.CLIENT_URL).split(',').map((origin)=>origin.trim()).filter(Boolean)
app.disable('x-powered-by')
app.use(helmet())
app.use(cors({
    origin : alowedOrigins,
    methods:['GET','POST','PUT','PATCH','DELETE'],
}
))
app.use(express.json())

app.use(express.urlencoded({extended:false}))
app.use(MongoSanitize())
const apiLimiter = rateLimit({
    windowMs : 15*60*1000,
    limit : 100,
    standardHeaders : 'draft-7',
    legacyHeaders :false,
    message:{succes : false,
        message:'Too many requests please try again later',
    },
})
app.use('/api',apiLimiter)
app.get('/api/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:'HireNGO API running ....',
    })
})
app.use('/api/jobs', jobRoutes)
const startServer = async()=>{
    try{
        await connectDB()
        app.listen(port,()=>{
            console.log(`server running...`)
        })
    }
    catch(error){
        console.log('server statup faild.')
        process.exit(1)
    }
}
startServer()