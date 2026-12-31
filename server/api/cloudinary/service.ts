import { cloudinaryResidentFolder } from "@/server/config/apiDomainPort";
import { v2 as cloudinary } from "cloudinary";

//cloudinary folder
const targetFolder: string = cloudinaryResidentFolder;

export async function uploadPhoto(
  file: Express.Multer.File,
  photoId?: string,
): Promise<string | null> {
  if (!file) throw new Error("No file provided");

  const result = new Promise<string | null>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: targetFolder,
          ...(photoId && {
            public_id: photoId,
            overwrite: true,
            invalidate: true,
          }),
        },
        (error, uploadResult) => {
          if (error || !uploadResult?.secure_url) {
            return reject(error ?? new Error("Cloudinary upload failed"));
          }
          console.log(
            `Buffer upload_stream with promise success - ${uploadResult.secure_url}`,
          );
          return resolve(uploadResult?.secure_url);
        },
      )
      .end(file.buffer);
  });

  return result;
}

export async function deletePhoto(photoId: string) {
  const deletePath = `${targetFolder}/${photoId}`;

  const { result: boolean } = await cloudinary.uploader.destroy(deletePath, {
    resource_type: "image",
    invalidate: true,
  });

  if (!boolean) {
    //delte failed
    return false;
  }

  //delete passed
  return true;
}
