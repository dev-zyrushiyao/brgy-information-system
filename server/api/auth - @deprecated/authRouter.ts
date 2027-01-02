import { Router } from "express";

/**
 * @deprecated Legacy route search API / discontinued.
 */
const authRouter = Router();
//add a function here for api
authRouter.get("/search/user", () => {});

export default authRouter;
