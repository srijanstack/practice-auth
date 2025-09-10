import express from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import  userRoutes  from "./routes/userroutes.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());
app.use('/api', userRoutes);


export const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

app.get("/", (req, res) => {
  res.send(process.env.PGPASSWORD);
});



app.listen(PORT, () => {
  console.log("no");
});
