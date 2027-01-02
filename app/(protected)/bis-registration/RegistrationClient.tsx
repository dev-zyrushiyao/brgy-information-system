"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

import Gender from "../../client-utils/constants/gender";

import { BetterAuthResponse } from "@/server/server-utils/types/response";

import { IoArrowBackCircleSharp } from "react-icons/io5";
import Link from "next/link";
import { RegisterForm } from "../../client-utils/types/form";
import PrimaryButton from "../../components/PrimaryButton";
import { userSignUp } from "../../client-service/signUp";
import { checkUserEmail } from "@/app/client-service/adminService";
import { Slide, toast, ToastContainer } from "react-toastify";
import {
  BadgeCheck,
  CircleAlert,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";

export default function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterForm>();

  const [result, setResult] = useState<BetterAuthResponse | null>(null);

  const onSubmit = async (form: RegisterForm) => {
    try {
      const toastId = toast.loading("Processing user registration...");

      const userExist = await checkUserEmail(form.email);
      //email is valid for registration - perform registration
      if (userExist.code === "EMAIL_NOT_FOUND") {
        const result = await userSignUp(form);

        toast.update(toastId, {
          render: `${result.message}`,
          type: "success",
          isLoading: false,
        });

        setResult(result);

        if (result.code !== "ACCOUNT_CREATION_SUCCESS") return;

        reset();
      } else {
        //email exist - invalid email for registration
        toast.update(toastId, {
          render: `${userExist.message}`,
          type: "error",
          isLoading: false,
        });
        setResult(userExist);
      }
    } catch (e) {
      console.log(e);
      const errorMessage: string =
        "An error occurred while checking the email.";

      toast.error(errorMessage);

      setResult({
        code: "INTERNAL_SERVER_ERROR",
        message: errorMessage,
      });
    }
  };

  function clearResult(): void {
    setResult(null);
  }

  return (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="register-form bg-gray-100 rounded-2xl p-10 md:w-150 w-80 flex flex-col items-center gap-5 relative inset-0"
      >
        <Link href={"/dashboard"}>
          <div className="absolute -top-5 -left-4 bg-blue-300 rounded-full opacity-90">
            <IoArrowBackCircleSharp size={24 * 2} />
            <div className="bg-white h-5 w-5 absolute top-4 left-4 inset-0 -z-10" />
          </div>
        </Link>

        <h5 className="text-center">
          Brgy Cinco Calamba <br /> Information System Registration Form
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
                onClick={clearResult}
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
          <PrimaryButton type="submit" label="Register" onClick={() => {}} />
        </div>
      </form>
      <ToastContainer
        transition={Slide}
        position="bottom-right"
        icon={({ type, isLoading }) => {
          if (isLoading)
            return <LoaderCircle className="stroke-gray-500 animate-spin" />;

          // theme is not used in this example but you could
          switch (type) {
            case "info":
              return <Info className="stroke-indigo-400" />;
            case "error":
              return <CircleAlert className="stroke-red-500" />;
            case "success":
              return <BadgeCheck className="stroke-green-500" />;
            case "warning":
              return <TriangleAlert className="stroke-yellow-500" />;
            default:
              return null;
          }
        }}
      />
    </div>
  );
}
