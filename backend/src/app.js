import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import ratelimit from "express-rate-limit"
import { ConnectDB } from "./config/db.js";
import productRoute from "./route/product.route.js";
dotenv.config()

const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(express.json())
app.use(cors({origin:process.env.CLIENT_URL}))
app.use(ratelimit({
  windowMs:15 * 60 * 1000,
  limit:100,
  message:{
    success:false,
    message:"To many request"
  }
}))


// route
app.use("/api/product",productRoute)
app.listen(port , async () => {
  await ConnectDB();
  console.log(`Server is running on port ${port}`);
});

