import { Router } from "express";
import multer from "multer";
import { createResident } from "./controller";

//accept a multi-part file
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // optional: 5 MB
});
const adminRouter = Router();

adminRouter.post("/create/resident", upload.single("image"), createResident);

export default adminRouter;
