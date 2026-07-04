import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  fetchOneProduct,
  fetchProduct,
  updateProduct,
} from "../controller/product.controller.js";

const productRoute = Router();

productRoute.get("/", fetchProduct);
productRoute.get("/:id", fetchOneProduct);

productRoute.post("/", createProduct);
productRoute.put("/:id", updateProduct);
productRoute.delete("/:id", deleteProduct);

export default productRoute;
