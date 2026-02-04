import express from "express";
import dotEnv from "dotenv";
import session from "express-session";
import mongoStore from "connect-mongo";


dotEnv.config();


//routes
import connectDB from "./configs/db.js"
import userRoutes from "./routes/userRoutes.js";

const port = process.env.port;
const app = express();



connectDB();

app.listen(port, ()=>{
    console.log(`App is running at http://localhost:${port}`)

})

//middleware

app.use(express.json());
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60, //1 hr
        },
        rolling: true,
        store: mongoStore.create({
            mongoUrl: process.env.MONGO_URI,
        }),
    }),
)

//routes
app.use("/api/auth", userRoutes);





