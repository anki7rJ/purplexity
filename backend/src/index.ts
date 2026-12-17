import express from "express"
import router from "./routes/authRoute"
import Queryrouter from "./routes/queryRoute"
import cors from 'cors'
import cookieParser from "cookie-parser"
import HistoryRouter from "./routes/historyRoutes"

const app = express()
app.use(cookieParser())
app.use(cors({
    origin:process.env.FRONTEND_URL|| "http://localhost:5173" ,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials:true
}))

app.use(express.json())
const port = process.env.PORT || 3000


app.use('/auth',router)
app.use('/query',Queryrouter)
app.use('/history',HistoryRouter)

app.listen(port ,()=>{
    console.log(`Your app is running on PORT ${port}`)
})
