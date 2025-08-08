// const express = require("express");
// const mongoose = require("mongoose");
import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/product.route.js";
const app = express();

//Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoutes);

//sample
app.get("/", (req, res) => {
  res.send("Hello form Node API Server Upd");
});

//mongoose database connection
mongoose
  .connect(
    "mongodb+srv://srinuindukuri2001:tgvXiC76pT6uWf1I@backenddb.96wzfju.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackEndDB"
  )
  .then(() => {
    console.log("Connected to the Database");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection Error");
  });
