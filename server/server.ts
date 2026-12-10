import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import userRouter from "./user/userRouter";

//execute with node server/server.ts
const app: Express = express();

process.loadEnvFile(".env.local");
const domain: string =
  (process.env.NEXT_PUBLIC_APP_URL as string) || "127.0.0.1";
const port: number = Number(process.env.NEXT_PUBLIC_PORT) || 3001;

//cors
app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

//routes
app.use(express.json());
app.use(userRouter);

app.listen(port, () => {
  console.log(`Server is running at http://${domain}:${port}`);
});
