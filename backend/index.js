// const express=require('express')
// const cors=require('cors')
// const mongoose  = require('mongoose')
// require('dotenv').config()
// const PORT=process.env.PORT
// const app=express()
// app.use(cors())
// app.listen(PORT,(req,res)=>{
//     console.log(`server is working http://localhost:${PORT}`)
// })
// const database=[{
//        "orderID":1111,
//        "orderLoc":"salem",
//        "orderStatus":"delivered",
//        "orderpay":"online",
//        "orderName":"selva",
//        "orderPrice":"100000",
//        "orderContact":"1234567890",
//        "orderDate":"10/12/2026",
//        "orderTime":"12.00",
//        "orderShippedDate":"11/12/2026",
//        "orderShippedTime":"12.00",
//        "orderLoc":"salem",
//        "orderTransitDate":"15/12/2026",
//        "orderTransitTime":"12.00",
//        "orderTransitLoc":"salem",
//        "orderProduct":" Apple iPhone",
//        "orderDeliveredDate":"15/12/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"mobile"
// },
// {
//        "orderID":1112,
//        "orderLoc":"chennai",
//        "orderStatus":"delivered",
//        "orderpay":"cod",
//        "orderName":"karthiga",
//        "orderPrice":"45000",
//        "orderContact":"9876543210",
//        "orderDate":"11/11/2026",
//        "orderTime":"09.00",
//        "orderShippedDate":"12/11/2026",
//        "orderShippedTime":"10.00",
//        "orderLoc":"chennai",
//        "orderTransitDate":"15/11/2026",
//        "orderTransitTime":"2.00",
//        "orderTransitLoc":"chennai",
//        "orderProduct":"laptop",
//        "orderDeliveredDate":"15/11/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"laptop"
// },
// {
//        "orderID":1113,
//        "orderLoc":"coimbatore",
//        "orderStatus":"on the way",
//        "orderpay":"online",
//        "orderName":"selva",
//        "orderPrice":"4000",
//        "orderContact":"5678912340",
//        "orderDate":"10/10/2026",
//        "orderTime":"1.00",
//        "orderShippedDate":"11/10/2026",
//        "orderShippedTime":"8.00",
//        "orderLoc":"coimbatore",
//        "orderTransitDate":"15/10/2026",
//        "orderTransitTime":"12.00",
//        "orderTransitLoc":"coimbatore",
//        "orderProduct":"airbuds",
//        "orderDeliveredDate":"15/10/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"airbuds"

// }
// ]
// app.get('/',(req,res)=>{
//     res.json(database)
// })
// app.use(express.json())
// app.post('/',(req,res)=>{
//     console.log(req.body)
// })

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("MONGODB IS CONNECTED"))
// .catch(()=>console.log("MONGODB ERROR"))

// const userSchema= new mongoose.Schema({
//   stud_id:{
//     type:Number,
//     required:false,
//     unique:true
//   },
//   name:{type:String,default:'name'},
//   email:{type:String,lowercase:false},
//   pass:Number,
//   status:Boolean
// })
// const Item=mongoose.model("Item", userSchema)
// app.post('/add', async (req,res)=>{
//   console.log(req.body);
//   const user=await(Item.create(req.body));
// })
// app.get('/add/:id',async(req,res)=>{
//   const users=await Item.findOne({pass:req.params.id});
//   res.send(users)
// })
// app.get('/add',async(req,res)=>{
//   const users=await Item.find()
//   res.send(users)
// })
// const ProductSchema=new mongoose.Schema({
//   id:Number,
//   name:String,
//   price:Number,
//   desc:String
// })
// const Product=mongoose.model("Product",ProductSchema)
// app.post('/addProduct',(req,res)=>{
//   const post=Product.create(req.body)
// })
// app.get('/addProduct',async(req,res)=>{
//    const prod=await Product.find()
//    res.send(prod)
// })
// app.get('/appProduct/:id',async(req,res)=>{
//   const prod=await Product.findOne({id:req.params.id})
//   res.send(prod)
// } )
// app.put('/addProduct/:id' , async (req,res)=>{
//   const prod=await Product.findOneAndUpdate(
//     {id: req.params.id},
//     req.body,
//     {new:true}
//   )
//   res.json(prod)
// })
// // app.delete('/addProduct/:id',async (req,res)=>{
// //   const prod=await Product.findOneAndDelete(
// //     {id:req.params.id}
// //   )
// //   res.json(prod)
// // })



// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// let products = [];
// let orders = [];

// app.post("/addProduct", (req, res) => {
//   products.push(req.body);
//   res.json(req.body);
// });

// app.get("/addProduct", (req, res) => {
//   res.json(products);
// });

// app.put("/addProduct/:id", (req, res) => {
//   products = products.map((item) => (item.id == req.params.id ? req.body : item));
//   res.json(req.body);
// });

// app.delete("/addProduct/:id", (req, res) => {
//   products = products.filter((item) => item.id != req.params.id);
//   res.json("deleted");
// });

// app.post("/order", (req, res) => {
//   orders.push(req.body);
//   res.json(req.body);
// });

// app.get("/order/:id", (req, res) => {
//   const data = orders.find((item) => item.orderId == req.params.id);
//   res.json(data);
// });

// app.listen(5000, () => {
//   console.log("APP is Working On http://localhost:5000");
// });



// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// let products = [];
// let orders = [];

// app.post("/addProduct", (req, res) => {
//   products.push(req.body);
//   res.json(req.body);
// });

// app.get("/addProduct", (req, res) => {
//   res.json(products);
// });

// app.put("/addProduct/:id", (req, res) => {
//   products = products.map((item) => (item.id == req.params.id ? req.body : item));
//   res.json(req.body);
// });

// app.delete("/addProduct/:id", (req, res) => {
//   products = products.filter((item) => item.id != req.params.id);
//   res.json("deleted");
// });

// app.post("/order", (req, res) => {
//   orders.push(req.body);
//   res.json(req.body);
// });

// app.get("/order/:id", (req, res) => {
//   const data = orders.find((item) => item.orderId == req.params.id);
//   res.json(data);
// });

// app.put("/order/:id", (req, res) => {
//   orders = orders.map((item) =>
//     item.orderId == req.params.id ? { ...item, status: req.body.status } : item
//   );
//   const updated = orders.find((item) => item.orderId == req.params.id);
//   res.json(updated);
// });

// app.listen(5000, () => {
//   console.log("APP is Working On http://localhost:5000");
// });




const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MONGO DB IS CONNECTED"))
  .catch((err) => console.log("DB ERROR:", err.message));

const ProductSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  desc: String,
});
const Product = mongoose.model("Product", ProductSchema);

const OrderSchema = new mongoose.Schema({
  orderId: Number,
  productName: String,
  price: Number,
  status: String,
});
const Order = mongoose.model("Order", OrderSchema);

app.post("/addProduct", async (req, res) => {
  try {
    const data = await Product.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.get("/addProduct", async (req, res) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.put("/addProduct/:id", async (req, res) => {
  try {
    const data = await Product.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true }
    );
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.delete("/addProduct/:id", async (req, res) => {
  try {
    const data = await Product.findOneAndDelete({ id: Number(req.params.id) });
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.post("/order", async (req, res) => {
  try {
    const data = await Order.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.get("/order/:id", async (req, res) => {
  try {
    const data = await Order.findOne({ orderId: Number(req.params.id) });
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.put("/order/:id", async (req, res) => {
  try {
    const data = await Order.findOneAndUpdate(
      { orderId: Number(req.params.id) },
      { status: req.body.status },
      { new: true }
    );
    res.json(data);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

app.listen(5000, () => {
  console.log("APP is Working On http://localhost:5000");
});
