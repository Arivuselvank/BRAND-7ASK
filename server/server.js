require("dotenv").config();
const express= require("express");
const cors=require("cors");
const connectDB = require("./config/db");
const cartRoutes=require("./routes/cartRoutes");
const authRoutes=require("./routes/authRoutes");
const productRoutes=require("./routes/ProductRoutes");
const orderRoutes=require("./routes/orderRoutes")
const paymentRoutes = require("./routes/paymentRoutes");
const app=express();
const PORT=5000;
app.use(express.json());
app.use(cors());
app.use("/api/auth",authRoutes);
app.use("/api/products",productRoutes)
app.use("/api/cart",cartRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/payments",paymentRoutes);
app.use("/api/orders", orderRoutes);
app.get("/",(req,res)=>{
res.send("Welcome to Shop_time")

})
connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log("server runnig on port "+PORT);
});
});
