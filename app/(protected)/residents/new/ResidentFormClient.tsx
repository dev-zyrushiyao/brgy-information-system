"use client";
import { adminPostResidence } from "@/app/client-service/adminService";
import Area from "@/app/client-utils/constants/area";
import Gender from "@/app/client-utils/constants/gender";
import { ResidentForm } from "@/app/client-utils/types/form";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

export default function ResidentFormClient() {
  const router = useRouter();


  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm<ResidentForm>();

  function clearImage() {
    const input = document.getElementById("image") as HTMLInputElement | null;
    if (input) input.value = "";
    resetField("image", { defaultValue: null });
  }

  return (
    <main className=" flex flex-col justify-center items-center">
      <h4>New Resident</h4>
      <form
        className="resident-form bg-white p-5 rounded-sm flex flex-col gap-10 md:w-150 w-70"
        onSubmit={handleSubmit((residentForm) => {
          const confirmed = confirm("Create this resident record?");
          if (!confirmed) return;

          adminPostResidence(residentForm);
        })}
      >
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="firstName">First Name:</label>
          <div className="input-wrapper">
            <input
              id="firstName"
              type="text"
              {...register("firstName", {
                required: "First name is required",
                maxLength: { value: 15, message: "Max length is 15" },
              })}
            />
            <p className="form-error">{errors.firstName?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="middleName">
            Middle Name: <span className="text-gray-500">(Optional)</span>
          </label>
          <div className="input-wrapper">
            <input
              id="middleName"
              type="text"
              {...register("middleName", {
                maxLength: { value: 15, message: "Max length is 15" },
              })}
            />
            <p className="form-error">{errors.middleName?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="lastName">Last Name:</label>
          <div className="input-wrapper">
            <input
              id="lastName"
              type="text"
              {...register("lastName", {
                required: "Last name is required",
                maxLength: { value: 15, message: "Max length is 15" },
              })}
            />
            <p className="form-error">{errors.lastName?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="gender">Gender:</label>
          <div className="input-wrapper">
            <select
              id="gender"
              {...register("gender", {
                required: "Birthday is required",
              })}
            >
              {Object.values(Gender).map((gender) => {
                return <option key={gender}>{gender}</option>;
              })}
            </select>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="birthday">Birthday:</label>
          <div className="input-wrapper">
            <input
              id="birthday"
              type="date"
              {...register("birthday", {
                required: "Birthday is required",
              })}
            />
            <p className="form-error">{errors.birthday?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="Address">Address:</label>
          <div className="input-wrapper">
            <input
              id="Address"
              type="text"
              {...register("address", {
                required: "Address is required",
              })}
            />
            <p className="form-error">{errors.address?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="area">Area:</label>
          <div className="input-wrapper">
            <select
              id="area"
              {...register("area", {
                required: "Birthday is required",
              })}
            >
              {Object.values(Area).map((area) => {
                return <option key={area}>{area}</option>;
              })}
            </select>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="contactNumber">Contact Number:</label>
          <div className="input-wrapper">
            <input
              id="contactNumber"
              type="text"
              maxLength={11}
              inputMode="numeric"
              {...register("contactNumber", {
                pattern: /^[0-9]+$/,
                maxLength: { value: 11, message: "Invalid Phone number" },
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/\D/g, "");
                },
              })}
            />
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="email">Email:</label>
          <div className="input-wrapper">
            <input id="email" type="email" {...register("email", {})} />
            <p className="form-error">{errors.email?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="image">
            Image: <span className="text-gray-500">(Optional)</span>
          </label>
          <div className="input-wrapper">
            <input
              id="image"
              type="file"
              accept="image/jpeg,image/png"
              {...register("image", {
                validate: {
                  fileType: (value) => {
                    const file =
                      value instanceof FileList
                        ? value.item(0)
                        : value instanceof File
                          ? value
                          : null;

                    if (!file) return true;
                    return (
                      ["image/jpeg", "image/png"].includes(file.type) ||
                      "Only JPEG and PNG files are allowed"
                    );
                  },
                },
              })}
            />
            <p className="form-error">{errors.image?.message}</p>
          </div>
        </div>
        <div className="flex flex-row justify-around">
          <PrimaryButton
            label="Add new Resident"
            onClick={() => {}}
            type="submit"
          />
          <button
            type="button"
            onClick={clearImage}
            className="border-2 border-red-300 bg-red-800 text-white rounded-xl p-3 cursor-pointer "
          >
            Remove Attached photo
          </button>
        </div>
      </form>
    </main>
  );
}
