
import express from "express";
import  {register, login, logout}  from "../controllers/userController.js";
import {isAuthenticated,isAllowed} from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/register", register);
router.post("/login", isAuthenticated, login);
router.post("/logout", logout);

router.post("/dashboard",isAllowed, (request, response) =>{
    response.json({message: "Welcome to dashboard"})
})



export default router;