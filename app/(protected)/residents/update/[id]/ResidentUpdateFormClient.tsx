"use client";
import {
  adminUpdateResident,
  fetchResidentById,
} from "@/app/client-service/adminService";
import Area from "@/app/client-utils/constants/area";
import Gender from "@/app/client-utils/constants/gender";
import { ResidentForm } from "@/app/client-utils/types/form";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import Image from "next/image";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Slide, ToastContainer, toast } from "react-toastify";
import {
  BadgeCheck,
  CircleAlert,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";
import { Resident } from "@/src/generated/prisma/client";
import { useRouter } from "next/navigation";

export default function ResidentFormClient({ id }: { id: string }) {
  const router = useRouter();

  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  //state
  const [preview, setPreview] = useState<string | null>(null);
  const [resident, setResident] = useState<Resident | null>(null);

  useEffect(() => {
    async function getResident() {
      const resident = await fetchResidentById(id);
      setResident(resident);
    }

    getResident();
  }, [id]);

  const {
    register,
    handleSubmit,
    resetField,
    reset,
    formState: { errors },
  } = useForm<ResidentForm>();

  function clearImage() {
    const input = document.getElementById("image") as HTMLInputElement | null;
    if (input) input.value = "";
    resetField("image", { defaultValue: null });

    setPreview(null);
  }

  if (!resident) {
    return null;
  }

  return (
    <main className="flex flex-col justify-center items-center">
      <h4>{`Update Resident Record`}</h4>
      <h6>{`ID: ${id}`}</h6>
      <form
        className="resident-form bg-white p-5 rounded-sm flex flex-col gap-10 md:w-150 w-70"
        onSubmit={handleSubmit(async (residentForm) => {
          const confirmed = confirm("Update this resident record?");
          if (!confirmed) return;

          // Toastify
          const toastLoading = toast.loading("Updating record...");

          try {
            const result = await adminUpdateResident(id, residentForm);
            if (result) {
              toast.update(toastLoading, {
                render: `${result.message}`,
                type: result.status ? "success" : "error",
                isLoading: false,
                autoClose: 2000,
                onClose: () => {
                  if (result.status) {
                    router.replace("/residents/view");
                    router.refresh();
                    reset();
                  }
                },
              });

              setPreview(null);
            }
          } catch (e) {
            throw new Error(`${e}`);
          }
        })}
      >
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="firstName">First Name:</label>
          <div className="input-wrapper">
            <input
              defaultValue={resident.firstName ?? ""}
              placeholder={resident.firstName ?? ""}
              id="firstName"
              type="text"
              {...register("firstName", {
                required: "First name is required",
                maxLength: { value: 15, message: "Max length is 15" },
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
                },
                pattern: {
                  value: /^[A-Za-z\s]+$/,
                  message: "Letters and spaces only",
                },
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
              defaultValue={resident.middleName ?? ""}
              placeholder={resident.middleName ?? ""}
              id="middleName"
              type="text"
              {...register("middleName", {
                maxLength: { value: 15, message: "Max length is 15" },
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
                },
                pattern: {
                  value: /^[A-Za-z\s]+$/,
                  message: "Letters and spaces only",
                },
              })}
            />
            <p className="form-error">{errors.middleName?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="lastName">Last Name:</label>
          <div className="input-wrapper">
            <input
              defaultValue={resident.lastName ?? ""}
              placeholder={resident.lastName ?? ""}
              id="lastName"
              type="text"
              {...register("lastName", {
                required: "Last name is required",
                maxLength: { value: 15, message: "Max length is 15" },
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
                },
                pattern: {
                  value: /^[A-Za-z\s]+$/,
                  message: "Letters and spaces only",
                },
              })}
            />
            <p className="form-error">{errors.lastName?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3 items-center">
          <label htmlFor="gender">Gender:</label>
          <div className="input-wrapper">
            <select
              defaultValue={resident.gender ?? Gender.Male}
              id="gender"
              {...register("gender", {
                required: "Gender is required",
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
              defaultValue={
                new Date(resident.birthday).toISOString().slice(0, 10) ?? ""
              }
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
              defaultValue={resident.address ?? ""}
              placeholder={resident.address ?? ""}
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
              defaultValue={resident.area ?? Area.Dennis1}
              {...register("area", {
                required: "Area is required",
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
              defaultValue={resident.contactNumber ?? ""}
              placeholder={resident.contactNumber ?? ""}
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
            <input
              defaultValue={resident.email ?? ""}
              placeholder={resident.email ?? ""}
              id="email"
              type="email"
              {...register("email", {})}
            />
            <p className="form-error">{errors.email?.message}</p>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col gap-3  items-center">
          <label htmlFor="image">
            Image: <span className="text-gray-500">(Optional)</span>
          </label>
          <div className="input-wrapper">
            <input
              className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700"
              id="image"
              type="file"
              accept="image/jpeg,image/png"
              {...register("image", {
                onChange: (e) => {
                  const file = e.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                },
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

        {resident.image && !preview && (
          <div className="file-preview flex flex-col items-end ">
            <div className="relative">
              <span className="text-sm">Current Photo:</span>
              <Image
                src={resident.image}
                alt="preview-file"

                height={200}
                width={200}
                unoptimized
              />
            </div>
          </div>
        )}

        {preview && (
          <div className="file-preview flex flex-col items-end ">
            <div className="relative">
              <span className="text-sm">Preview:</span>
              <Image
                src={preview}
                alt="preview-file"

                height={200}
                width={200}
                unoptimized
              />
            </div>
          </div>
        )}

        <div className="flex flex-row justify-around">
          <PrimaryButton
            label="Update Records"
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
    </main>
  );
}
