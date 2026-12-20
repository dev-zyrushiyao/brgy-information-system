import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import userRouter from "./api/user/userRouter";
import { corsUrl, domain, port } from "./apiConfig";
import { toNodeHandler } from "better-auth/node";
import { auth } from "@/app/client-utils/authentication/authConfig";
import { requireRole } from "@/app/client-utils/middleware/requireRole";
import Role from "./server-utils/constants/role";

//execute with node server/server.ts
//execute with npx tsx watch server/server.ts
const app: Express = express();

//cors
app.use(
  cors({
    origin: corsUrl,
  }),
);

//Api Route with BetterAuth
//built-in endpoints sign-up, sign-in, sign-out, session checks, callbacks
app.all("/api/auth/*splat", toNodeHandler(auth));

//routes
app.use(express.json());
//routes-user (postponed) - use built-in api for sign-in and sign up
app.use("/api/user", userRouter);

//routes-auth
// app.use("/api/staff", requireRole(Role.Staff, Role.Administrator), staffRouter);
// app.use("/api/admin", requireRole(Role.Administrator), adminRouter);

app.listen(port, () => {
  console.log(`Server is running at http://${domain}:${port}`);
});
