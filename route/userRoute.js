import express from "express";

import {register, login, profile} from "../controller/userController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/create-account", register);
router.post("/login",login);
router.get("/profile", authMiddleware, profile)

export default router;