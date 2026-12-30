import { v2 as cloudinary } from "cloudinary";

export async function uploadPhoto(
  file: Express.Multer.File,
  cloudinaryPhotoId?: string,
): Promise<string | null> {
  //cloudinary folder
  const targetFolder: string = "brgy-information-system-residents";

  if (!file) throw new Error("No file provided");
  
  
  const result = new Promise<string | null>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: targetFolder,
          ...(cloudinaryPhotoId && {
            public_id: cloudinaryPhotoId,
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
