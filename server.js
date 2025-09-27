import express from "express";
const app = express();
import cors from "cors";
import { fetchProduct, fetchProducts, editProduct, deleteProduct, addProduct, excludeProducts } from "./database.js";

app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:3000',    // React dev server
    'http://localhost:5173',    // Vite dev server  
    "https://store-front-b680uz1rt-aakas-projects-c47f20de.vercel.app/ " ],
  credentials: true
}));

const PORT = process.env.PORT || 5000;


app.get("/products", async (req, res) => {
    const products = await fetchProducts();
    res.json({products: products});
})

app.get("/products/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const product = await fetchProduct(id);
    res.status(201).json({
        message: "Found Product",
        product: product
    })
})

app.get("/products/read/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const products = await excludeProducts(id);
    res.status(201).json({
        message: "Excluded Product",
        products: products,
    })
})

app.post("/products", async (req, res) => {
    const { productName, productImage, productDetails, productPrice } = req.body;
    const product = await addProduct(productName, productPrice, productDetails, productImage);
    res.status(201).json({
        message: "Product successfully added",
        product: product
    })
})

app.delete("/products", async (req, res) => {
    const id = parseInt(req.params.id);
    await deleteProduct(id);
    res.status(201).json({
        message: "Successfully deleted product",
    })
})

app.put("/products/:id", async (req, res) => {
    const { productName, productPrice, productDetails, productImage } = req.body;
    const id = parseInt(req.params.id);
    const product = await editProduct(id, productName, productPrice, productDetails, productImage);
    res.status(201).json({
        message: "Product successfully updated",
        product: product,
    })
})

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})
