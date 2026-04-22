const mongoose = require("mongoose");
const connectDB = require("./db");

connectDB();

/* ---------------- SCHEMAS ---------------- */

// Subdocument schema (Dimensions)
const dimensionSchema = new mongoose.Schema({
  width: Number,
  height: Number,
  depth: Number,
  unit: { type: String, default: "cm" }
});

// Main Product schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    description: String,

    category: {
      type: String,
      default: "General"
    },

    isAvailable: {
      type: Boolean,
      default: true
    },

    dimensions: dimensionSchema,

    tags: [String]
  },
  { timestamps: true }
);

// Model
const Product = mongoose.model("Product", productSchema);

/* ---------------- TEST FUNCTION ---------------- */

const run = async () => {
  try {
    // Create product
    const product = new Product({
      name: "Laptop",
      price: 1200,
      description: "High performance laptop",
      category: "Electronics",
      tags: ["new", "featured"],
      dimensions: {
        width: 30,
        height: 20,
        depth: 2
      }
    });

    await product.save();
    console.log("Product saved successfully:");
    console.log(product);

    // Fetch all products
    const products = await Product.find();
    console.log("\nAll Products:");
    console.log(products);

  } catch (error) {
    console.error("Error:", error.message);
  }
};

run();