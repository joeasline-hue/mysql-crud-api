import express from "express";
import {
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/apiController.js";

const router = express.Router();

router.post("/add", addProduct);

router.get("/get/:id", getProduct);

router.put("/update/:id", updateProduct);

router.delete("/delete/:id", deleteProduct);

export default router;