require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./src/db/Connection");
connectDB();
const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["PUT", "GET", "POST", "DELETE", "PATCH"],
    credentials:true,
  })
);
app.use(express.json());
const cookieparser=require("cookie-parser")
app.use(cookieparser())
app.use("/image", express.static("public/image"));

const userRouter=require("./src/Routes/userRoute")
app.use('/api/user',userRouter)

const adminRoutes=require("./src/Routes/adminRoutes")
app.use('/api/admin',adminRoutes)
const productRoutes=require("./src/Routes/productRoutes")
app.use('/api/product',productRoutes)

const orderRoute=require("./src/Routes/orderRoute")
app.use('/api/order',orderRoute)

let PORT = 9000 || process.env.PORT;
app.listen(PORT, () => {
  console.log(`App is running in port number ${PORT}`);
});
