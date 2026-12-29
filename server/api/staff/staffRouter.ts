import { Router } from "express";
import { viewAllResident } from "./controller";

const staffRouter = Router();

staffRouter.get("/view/residents", viewAllResident);

export default staffRouter;
