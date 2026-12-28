import express from "express"
import { listUser, loginUser, registerUser, removeUser, updateaddress, listone, logOut, sendVerifyOtp, verifyEmail,forgotpass_sendotp,emailverifyotp,changepass} from "../controllers/userController.js"
import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router()

userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/listUser",listUser);
userRouter.post("/listone",listone);
userRouter.post("/remove",removeUser);
userRouter.post("/logout",logOut);
userRouter.post("/send-verify-otp",authMiddleware,sendVerifyOtp);
userRouter.post("/verifyAccount",authMiddleware,verifyEmail);
userRouter.post("/addressupdate",updateaddress);
userRouter.post("/sendotp",forgotpass_sendotp);
userRouter.post("/verifyotp",emailverifyotp);
userRouter.post("/changepass",changepass);
export default userRouter;