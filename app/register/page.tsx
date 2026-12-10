"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { json } from "stream/consumers";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
};

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    const domain: string =
      (process.env.NEXT_PUBLIC_APP_URL as string) || "127.0.0.1";
    const port: number = Number(process.env.NEXT_PUBLIC_PORT) || 3001;

    console.log(data.email);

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

    const result = await res.json();
    console.log(result.message);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", {
            required: "First name is required",
            minLength: { value: 2, message: "Min length is 2" },
          })}
        />
        <p>{errors.name?.message}</p>

        <input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
          })}
        />
        <p>{errors.email?.message}</p>

        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 9, message: "minimum is 9 characters" },
          })}
        />
        <p>{errors.password?.message}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
