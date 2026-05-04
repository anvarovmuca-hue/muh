require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mahsulotlar API",
      version: "1.0.0",
      description: "Server.js orqali ishlovchi API",
    },
    servers: [{ url: "http://localhost:5000" },
      {url:"https://muh-1cws.onrender.com" , description:'porno url'}],
  },
 
  apis: [path.join(__dirname, "server.js")], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

let products = [
  { id: 1, name: "iPhone 15", price: 1200 },
  { id: 2, name: "MacBook Air", price: 1500 }
];

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Barcha mahsulotlarni olish
 *     responses:
 *       200:
 *         description: OK
 */
app.get("/api/products", (req, res) => {
  res.json(products);
});

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Yangi mahsulot qo'shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Yaratildi
 */
app.post("/api/products", (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(5000, () => {
  console.log("Server: http://localhost:5000/api-docs");
});
