import { Router } from "express";
import { login, register } from "./controller";

const userRouter = Router();

/**
 * @deprecated standard login method is no longer used due to Better-Auth built-in sign-in API : api/auth/sign-in/email
 */
userRouter.post("/register", register);
// userRouter.post("/login", login);

export default userRouter;
