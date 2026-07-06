import db from "../config/db.js";

// Add Product
const addProduct = (req, res) => {
  const { name, price } = req.body;

  const sql = "INSERT INTO products (name, price) VALUES (?, ?)";

  db.query(sql, [name, price], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to add product",
      });
    }

    res.status(201).json({
      message: "Product added successfully",
      id: result.insertId,
    });
  });
};

// Get Product
const getProduct = (req, res) => {
  const { id } = req.params;

  console.log("ID:",id);

  const sql = "SELECT * FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch product",
      });
    }

    res.status(200).json(result);
  });
};

// Update Product
const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;

  const sql = "UPDATE products SET name = ?, price = ? WHERE id = ?";

  db.query(sql, [name, price, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Failed to update product",
      });
    }

    console.log(result);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
    });
  });
};

// Delete Product
const deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to delete product",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  });
};

export {
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
};