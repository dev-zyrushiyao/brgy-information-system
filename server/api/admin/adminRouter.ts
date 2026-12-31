import { Router } from "express";
import {
  createResident,
  fetchUser,
  getResidentById,
  promoteUser,
  removeResident,
  updateResident,
} from "./controller";
import { upload } from "@/server/config/multer";

const adminRouter = Router();
//Resident
adminRouter.post("/create/resident", upload.single("image"), createResident);
adminRouter.get("/view/resident/:id", getResidentById);
adminRouter.patch(
  "/update/resident/:id",
  upload.single("image"),
  updateResident,
);
adminRouter.delete("/delete/resident/:id", removeResident);

//User
adminRouter.get("/search/user/:id", fetchUser);
adminRouter.patch("/update/role/user/:id" , promoteUser)

export default adminRouter;
