//Domain and Port Config

// loads .env.local on ExpressJS (Backend) - Skips this on NextJS(Frontend)
if (typeof process.loadEnvFile === "function") {
  process.loadEnvFile(".env");
}

//backend
export const domain: string =
  (process.env.NEXT_PUBLIC_APP_URL as string) || "127.0.0.1";
export const port: number = Number(process.env.NEXT_PUBLIC_PORT) || 3001;

//cors - frontend
export const corsUrl =
  (process.env.NEXT_CORS_URL as string) || "http://localhost:3000";
