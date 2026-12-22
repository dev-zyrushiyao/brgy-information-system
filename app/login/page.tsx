"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import brgyLogo from "@/public/brgy_logo.png";
import Link from "next/link";
import PrimaryButton from "../components/PrimaryButton";

import { userSignIn } from "../client-service/signIn";
import {
  BetterAuthResponse,
  LoginResponse,
} from "@/server/server-utils/types/response";
import { useRouter } from "next/navigation";
import { domain, port } from "@/server/apiConfig";

export default function LoginPage() {
  const [loginResult, setLoginResult] = useState<BetterAuthResponse | null>(
    null,
  );

  const router = useRouter();

  return (
    <div>
      <main className="flex flex-row">
        <div className="left-side bg-blue-200 h-dvh w-full" />
        <div className="right-side bg-white md:w-250 w-400 h-dvh flex flex-col">
          <form
            method="POST"
            // action={async (formdata) => {
            //   setLoginResult(null);
            //   const res = await userSignIn(formdata);

            //   setLoginResult(res);
            // }}
            onSubmit={async (e) => {
              e.preventDefault();
              setLoginResult(null);

              const formData = new FormData(e.currentTarget);

              const res = await userSignIn(formData);

              if (res.code !== "LOGIN_SUCCESS") {
                setLoginResult(res);
                return;
              }

              router.replace("/dashboard");
              router.refresh();
            }}
            className="login-form flex flex-col justify-center items-center w-full h-full gap-7"
          >
            <div className="title-wrapper text-center">
              <div className="img-wrapper relative flex flex-col items-center">
                <Image
                  src={brgyLogo}
                  alt="brgy-cinco-logo"
                  loading="eager"
                  height={24 * 4}
                  width={24 * 4}
                  className="object-cover inset-0"
                />
              </div>
              <h3>Brgy Cinco Calamba</h3>
              <h5>Information System</h5>
            </div>

            <div className="input-wrapper">
              <div className="h-7 w-fit">
                {loginResult && (
                  <p
                    role="alert"
                    className={`${loginResult.code === "LOGIN_SUCCESS" ? "text-green-600" : "text-red-500"}`}
                  >
                    {loginResult.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" />
              </div>
              <div>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" />
              </div>
            </div>
            <PrimaryButton type="submit" label="Login" onClick={() => {}} />
          </form>
          <p className="bg-gray-300 p-5">
            {`Developed by `}
            <Link href={"https://zyrushiyao.vercel.app/"}>
              <span className="italic font-semibold"> Zyrus Hiyao</span>
            </Link>
            <br />
            {`Github: `}
            <Link href={"https://github.com/dev-zyrushiyao"}>
              <span className="italic font-semibold">
                https://github.com/dev-zyrushiyao
              </span>
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
