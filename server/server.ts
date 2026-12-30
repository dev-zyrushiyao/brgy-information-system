//Cloudinary import
import "dotenv/config";
import "./config/cloudinary";

import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import userRouter from "./api/user - legacy @deprecated/userRouter";
import { corsUrl, domain, port } from "./config/apiDomainPort";
import { toNodeHandler } from "better-auth/node";
import { auth } from "@/server/config/betterAuth";
import { requireRole } from "@/app/client-utils/middleware/requireRole";
import Role from "./server-utils/constants/role";
import adminRouter from "./api/admin/adminRouter";
import staffRouter from "./api/staff/staffRouter";

//execute with node server/server.ts or
//execute with npx tsx watch server/server.ts
const app: Express = express();

//cors
app.use(
  cors({
    origin: corsUrl,
    credentials: true, //allows to send and receive cookie and authorization across different origins (BetterAuth)
  }),
);

//Api Route with BetterAuth
//built-in endpoints sign-up, sign-in, sign-out, logout session checks, callbacks
app.all("/api/auth/*splat", toNodeHandler(auth));

//routes
app.use(express.json());

//routes-user (Deprecated)
// used for standard registration/login; use built-in api of Better Auth for sign-in and sign up instead
// app.use("/api/user", userRouter);

//routes-auth
app.use("/api/admin", requireRole(Role.Administrator), adminRouter);
app.use(
  "/api/staff/",
  requireRole(Role.Administrator, Role.Staff),
  staffRouter,
);

app.listen(port, () => {
  console.log(`Server is running at http://${domain}:${port}`);
});
