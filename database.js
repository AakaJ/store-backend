import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
}).promise();

export const fetchProducts = async () => {
    const [rows] = await pool.query("SELECT * FROM products");
    return rows;
}

export const fetchProduct = async (id) => {
    const [result] = await pool.query(`
        SELECT * FROM products WHERE id = ?
    `, [id]);
    return result[0];
}

export const excludeProducts = async (id) => {
    const [result] = await pool.query(`
        SELECT * FROM products WHERE id <> ?
    `, [id])
    return result;
}

export const addProduct = async (productName, productPrice, productDetails, productImage) => {
    const [product] = await pool.query(`
        INSERT INTO products (productName, productPrice, productDetails, productImage)
        VALUES(?, ?, ?, ?);
    `, [productName, productPrice, productDetails, productImage])
    const id = insertId;
    return fetchProduct(id)
}

export const deleteProduct = async (id) => {
    const product = await pool.query(`
        DELETE FROM products WHERE id = ?
    `, [id])
    return fetchProducts();
}

export const editProduct = async (id, productName, productPrice, productDetails, productImage) => {
    const [product] = await pool.query(`
        UPDATE products SET productName = ?, productPrice = ?, productDetails = ?, productImage = ? WHERE id = ?
    `, [productName, productPrice, productDetails, productImage, id])
    return product;
}