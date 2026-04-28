const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const Product = require("./models/Product")

const app = express()
app.use(cors())
app.use(express.json())

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mernTask")
  .then(() => console.log("MongoDB Connected"))

// GET all products
app.get("/products", async (req, res) => {
  const products = await Product.find()
  res.json(products)
})

// CREATE product
app.post("/products", async (req, res) => {
  const newProduct = new Product(req.body)
  await newProduct.save()
  res.json(newProduct)
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})