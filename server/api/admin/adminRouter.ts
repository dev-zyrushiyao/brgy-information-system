import { Router } from "express";
import { createResident } from "./controller";
import { upload } from "@/server/config/multer";

const adminRouter = Router();
adminRouter.post("/create/resident", upload.single("image"), createResident);

export default adminRouter;
