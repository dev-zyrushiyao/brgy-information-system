import { Router } from "express";
import { getAllResidents, getResidentStatistics } from "./controller";

const staffRouter = Router();

staffRouter.get("/view/residents", getAllResidents);
staffRouter.get("/view/resident-statistics", getResidentStatistics);

export default staffRouter;
