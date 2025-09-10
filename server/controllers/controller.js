import { pool } from "../server.js";
import bcrypt from 'bcrypt';
import  jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();


export const getUsers = async (req, res) => {
  try {
    const query = "SELECT * FROM userinfo";
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
}

export const createUser = async (req, res) => {

  const { name, email, state, password, desc } = req.body;

  try {
 const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO userinfo (name, email, state, password)
      VALUES ($1, $2, $3, $4)
      RETURNING id
    `;
    const values = [name, email, state, hashedPassword];


    const result = await pool.query(query, values);
    const userId = result.rows[0].id;
     const query1 =
    `INSERT INTO useracc (userid, discription)
    VALUES ($1,$2);`

    const values1 = [userId, desc] 
    await pool.query(query1,values1);

    res.json({ message: "Signed up successfully" });
  } catch (err) {
    console.error("DB ERROR:", err);
    res.status(500).send("Server error");
  }
}

export const deleteUser = async(req,res)=>{
  const id = req.params.id;

  try {
    const query = `DELETE FROM userinfo WHERE id = $1`;
    const value = [id];
    const result = await pool.query(query,value);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  }
   catch (err) {
    console.error("DB ERROR:", err);
    res.status(500).send("Server error");
  }
}

export const loginUser = async(req,res)=>{
    const { name, password} = req.body;

    try{
        const query = `SELECT * FROM userinfo WHERE name = $1`;
        const value = [name];

        const result = await pool.query(query,value);

        if(result.rows.length === 0) return res.status(401).json({message:"invalid credentials"})
        const trueuser = result.rows[0];

        const isValid = await bcrypt.compare(password, trueuser.password);
        if(!isValid) return res.status(401).json({message:"invalid credentials"});
        
        const token = jwt.sign({username: trueuser.name, id: trueuser.id}, process.env.secretkey, {expiresIn: '1h'} );

        res.cookie( "token", token, {  
        httpOnly: true,     
        secure: false,      
        sameSite: strict } );

        res.status(200).json({ message: "Logged in successfully" })

    }
    catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Server error");
    }
}

export async function getProfile(req, res){
      const { name } = req.body;
      try{
          const query = `SELECT * FROM userinfo
          WHERE name = $1`;
          const query1 = `SELECT * FROM  useracc
          WHERE userid = $1`;
          const result = await pool.query(query,[name]);
          const userid = await result.rows[0].id;
          const userInfo = await pool.query(query1,[userid])
          res.json(userInfo.rows[0]);
      }
          catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Server error");
    }
  }