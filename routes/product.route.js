import express from "express";
const Router = express.Router();
//import Router from express.Router;

import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

Router.get("/", getProducts);
Router.get("/:id", getProduct);
Router.post("/", createProduct);
Router.put("/:id", updateProduct);
Router.delete("/:id", deleteProduct);

export default Router;
