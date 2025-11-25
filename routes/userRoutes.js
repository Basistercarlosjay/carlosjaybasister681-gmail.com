import express from "express";
import { getAllUsers, getSingleUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);        // Get all
router.get("/:id", getSingleUser);   // Get one

export default router;
