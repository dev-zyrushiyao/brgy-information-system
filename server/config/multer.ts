import multer from "multer";

//accept a multi-part file
//saves the image temporarily in the RAM
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // optional: 5 MB
});
