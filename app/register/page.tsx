"use client";

import { domain, port } from "@/server/config/apiDomainPort";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

import Gender from "../client-utils/constants/gender";

import {
  BetterAuthResponse,
  RegistrationResponse,
} from "@/server/server-utils/types/response";

import { IoArrowBackCircleSharp } from "react-icons/io5";
import Link from "next/link";
import { RegisterForm } from "../client-utils/types/form";
import PrimaryButton from "../components/PrimaryButton";
import { userSignUp } from "../client-service/signUp";

export default function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterForm>();

  const [result, setResult] = useState<BetterAuthResponse | null>(null);

  const onSubmit = async (form: RegisterForm) => {
    //trim the data sending to backend
    // const payload = {
    //   ...data,
    //   email: data.email.trim().toLowerCase(),
    //   firstName: data.firstName.trim(),
    //   middleName: data.middleName?.trim() || null,
    //   lastName: data.lastName.trim(),
    // };

    // const res = await fetch(`http://${domain}:${port}/api/user/register`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });

    // const result = (await res.json()) as RegistrationResponse;

    // if (!res.ok) {
    //   //Email already exist
    //   setResult(result);
    // }

    const result = await userSignUp(form);

    console.log(`${result.message} : ${result.code}`);
    setResult(result);

    if (result.code !== "ACCOUNT_CREATION_SUCCESS") return;

    reset();
  };

  function clearResult(): void {
    setResult(null);
  }

  return (
    <div className="bg-blue-300 min-h-dvh p-20 flex flex-col justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="register-form bg-gray-100 rounded-2xl p-10 md:w-150 w-100 flex flex-col items-center gap-5 relative inset-0"
      >
        <Link href={"/"}>
          <div className="absolute -top-5 -left-10 bg-blue-300 rounded-full z-10 opacity-90">
            <IoArrowBackCircleSharp size={24 * 3} />
            <div className="bg-white h-10 w-10 absolute top-4 left-4 inset-0 -z-10" />
          </div>
        </Link>

        <h5 className="text-center">
          Brgy Cinco Calamba <br /> Information System Registration Form
          <br />
          <span className="font-bold text-lg bg-amber-300">{`Use this registration only to create the first (admin) account , this doesn't have email validation checker it will show registration success but it won't create in the database`}</span>
        </h5>

        <div className="wrapper flex flex-col gap-5 p-5">
          {result && (
            <h6
              className={`text-center ${result.code === "ACCOUNT_CREATION_SUCCESS" ? "text-green-600" : "text-red-600"}`}
            >
              {result.message ?? "Something went wrong."}
            </h6>
          )}
          <div className="form-section">
            <label htmlFor="first-name">First Name:</label>
            <div>
              <input
                id="first-name"
                {...register("firstName", {
                  required: "First name is required",
                  minLength: { value: 2, message: "Min length is 2" },
                })}
                onClick={clearResult}
              />
              <p className="form-error">{errors.firstName?.message}</p>
            </div>
          </div>

          <div className="form-section">
            <label htmlFor="middle-name">
              Middle Name: <span className="text-gray-400">(Optional)</span>
            </label>
            <div>
              <input
                id="middle-name"
                {...register("middleName", {})}
                onClick={clearResult}
              />
              <p className="form-error">{errors.middleName?.message}</p>
            </div>
          </div>
          <div className="form-section">
            <label htmlFor="last-name">Last Name:</label>
            <div>
              <input
                id="last-name"
                {...register("lastName", {
                  required: "Last name is required",
                  minLength: { value: 2, message: "Min length is 2" },
                })}
              />
              <p className="form-error">{errors.lastName?.message}</p>
            </div>
          </div>

          <div className="form-section">
            <label htmlFor="gender">Gender:</label>
            <select id="gender" {...register("gender")} onClick={clearResult}>
              {Object.values(Gender).map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </div>

          <div className="form-section">
            <label htmlFor="email">Email:</label>
            <div>
              <input
                id="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email",
                  },
                })}
                onClick={clearResult}
              />
              <p className="form-error">{errors.email?.message}</p>
            </div>
          </div>

          <div className="form-section">
            <label htmlFor="password">Password:</label>
            <div>
              <input
                id="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 9, message: "minimum is 9 characters" },
                })}
                onClick={clearResult}
              />
              <p className="form-error">{errors.password?.message}</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <PrimaryButton type="submit" label="Login" onClick={() => {}} />
        </div>
      </form>
    </div>
  );
}
