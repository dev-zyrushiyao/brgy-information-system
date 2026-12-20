"use client";

import { domain, port } from "@/server/api";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

import Gender from "../client-utils/constants/gender";

import { RegistrationResponse } from "@/server/server-utils/types/response";

import { IoArrowBackCircleSharp } from "react-icons/io5";
import Link from "next/link";
import { RegisterForm } from "../client-utils/types/DTO";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>();

  const [result, setResult] = useState<RegistrationResponse | null>(null);

  const onSubmit = async (data: RegisterForm) => {
    const res = await fetch(`http://${domain}:${port}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error(
        `Register request failed (${res.status}): ${errorBody || res.statusText}`,
      );
    }

    const result = (await res.json()) as RegistrationResponse;

    setResult(result);
  };

  return (
    <div className="bg-blue-300 min-h-dvh p-20 flex flex-col justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-100 rounded-2xl p-10 md:w-130 w-100 flex flex-col items-center gap-5 relative inset-0"
      >
        <Link href={"/"}>
          <div className="absolute -top-5 -left-10 bg-blue-300 rounded-full z-10 opacity-90">
            <IoArrowBackCircleSharp size={24 * 3} />
            <div className="bg-white h-10 w-10 absolute top-4 left-4 inset-0 -z-10" />
          </div>
        </Link>

        <h5 className="text-center">
          Brgy Cinco Calamba <br /> Information System Registration Form
        </h5>
        {result && (
          <h4
            className={`${result.status === "passed" ? "text-green-600" : "text-red-600"} text-center`}
          >
            {result.message}
          </h4>
        )}
        <div className="wrapper flex flex-col gap-5 p-5">
          <div className="form-section">
            <label htmlFor="first-name">First Name:</label>
            <div>
              <input
                className="border rounded-sm"
                id="first-name"
                {...register("firstName", {
                  required: "First name is required",
                  minLength: { value: 2, message: "Min length is 2" },
                })}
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
                className="border rounded-sm"
                id="middle-name"
                {...register("middleName", {})}
              />
              <p className="form-error">{errors.middleName?.message}</p>
            </div>
          </div>
          <div className="form-section">
            <label htmlFor="last-name">Last Name:</label>
            <div>
              <input
                className="border rounded-sm"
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
            <select id="gender" {...register("gender")}>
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
                className="border rounded-sm"
                id="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email",
                  },
                })}
              />
              <p className="form-error">{errors.email?.message}</p>
            </div>
          </div>

          <div className="form-section">
            <label htmlFor="password">Password:</label>
            <div>
              <input
                className="border rounded-sm"
                id="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 9, message: "minimum is 9 characters" },
                })}
              />
              <p className="form-error">{errors.password?.message}</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button type="submit" className="primary-btn">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
