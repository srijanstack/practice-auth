import express from 'express';
import { getUsers, deleteUser, createUser, loginUser, getProfile } from '../controllers/controller.js';
import { authMiddleware } from '../middleware/authentification.js';

const router = express.Router();

router.get("/users", getUsers);

router.post("/signup", createUser );

router.delete("/delete/:id", deleteUser);

router.get('/login',  loginUser);

router.get('/profile', authMiddleware, getProfile);

export default router;