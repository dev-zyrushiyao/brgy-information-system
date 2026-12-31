export function formatToCloudinaryId(id: string): string {
  const cloudinaryPhotoId = `resident_${id}`;

  return cloudinaryPhotoId;
}
