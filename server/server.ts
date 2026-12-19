import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import userRouter from "./user/userRouter";
import { corsUrl, domain, port } from "./api";

//execute with node server/server.ts
//execute with npx tsx watch server/server.ts
const app: Express = express();

//cors
app.use(
  cors({
    origin: corsUrl,
  }),
);

//routes
app.use(express.json());
app.use(userRouter);

app.listen(port, () => {
  console.log(`Server is running at http://${domain}:${port}`);
});
