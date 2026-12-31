//Domain and Port Config

// loads .env on ExpressJS (Backend) - Skips this on NextJS(Frontend)
if (typeof process.loadEnvFile === "function") {
  process.loadEnvFile(".env");
}

//backend
export const domain: string = (
  (process.env.NEXT_PUBLIC_APP_URL as string) || "127.0.0.1"
).trim();
export const port: number = Number(process.env.NEXT_PUBLIC_PORT) || 8080;

//cors - frontend
export const corsUrl: string = (
  (process.env.NEXT_CORS_URL as string) || "http://127.0.0.1:3000"
).trim();

//cloudinary target folder
export const cloudinaryResidentFolder: string = (
  (process.env.CLOUDINARY_RESIDENT_FOLDER as string) || ""
).trim();
