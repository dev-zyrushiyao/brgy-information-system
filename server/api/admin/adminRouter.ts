import { Router } from "express";
import {
  createResident,
  fetchUser,
  getResidentById,
  updateResident,
} from "./controller";
import { upload } from "@/server/config/multer";

const adminRouter = Router();
adminRouter.post("/create/resident", upload.single("image"), createResident);
adminRouter.get("/view/resident/:id", getResidentById);
adminRouter.patch(
  "/update/resident/:id",
  upload.single("image"),
  updateResident,
);
adminRouter.get("/search/user/:id", fetchUser);

export default adminRouter;
