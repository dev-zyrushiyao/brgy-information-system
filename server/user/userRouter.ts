import { Router } from "express";
import { register } from "./controller";

const userRouter = Router();
userRouter.post("/register", register);

export default userRouter;
