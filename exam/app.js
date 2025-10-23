import express from "express";
import dotenv from "dotenv";
import validaton from "./middlwarevalidation.js";
import cors from "cors";    
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname,)));

let product = [];

app.get("/products", (req, res) => {

    res.json(product);
});

app.post("/products", validaton, (req, res) => {
    const { name, age } = req.body;
    if(!name || !age) {
        return res.status(400).json({ error: "invalid name or age" });
    }

    const newproduct = {
        name,
        age
    };

    product.push(newproduct);
    res.status(201).json(newproduct);
});
    

app.listen(process.env.PORT,  () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});