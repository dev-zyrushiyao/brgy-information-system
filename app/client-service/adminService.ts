import { domain, port } from "@/server/config/apiDomainPort";
import { ResidentForm } from "../client-utils/types/form";
import { BetterAuthResponse, FormResponse } from "@/server/server-utils/types/response";
import { User } from "@/src/generated/prisma/client";

export async function adminPostResidence(residentForm: ResidentForm) {
  const birthdayValue =
    residentForm.birthday instanceof Date
      ? residentForm.birthday.toISOString()
      : String(residentForm.birthday);

  const formData = new FormData();
  formData.append("firstName", residentForm.firstName.trim());
  formData.append("middleName", residentForm.middleName?.trim() ?? "");
  formData.append("lastName", residentForm.lastName.trim());
  formData.append("gender", residentForm.gender);
  formData.append("birthday", birthdayValue);
  formData.append("address", residentForm.address.trim());
  formData.append("area", residentForm.area);
  formData.append("contactNumber", residentForm.contactNumber?.trim() ?? "");
  formData.append("email", residentForm.email?.trim().toLowerCase() ?? "");

  const file =
    residentForm.image instanceof FileList
      ? residentForm.image.item(0)
      : residentForm.image instanceof File
        ? residentForm.image
        : null;

  if (file) {
    formData.append("image", file);
  }

  //save the form to a new form data
  //remove the fetch header
  //remove JSON.stringify
  //this is to prevent the image input transforming to a empty object {}
  //sending to backend as multipart/form-data
  //add multer on adminRoute (express-backend)
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/admin/create/resident`,
      {
        method: "POST",
        credentials: "include",
        body: formData,
      },
    );

    const result = (await res.json()) as FormResponse;

    if (!res.ok) {
      //return status: false
      return result;
    }

    //return status: true
    return result;
  } catch (e) {
    console.log(e);
    return { status: false, message: `error: ${e}` } as FormResponse;
  }
}

export async function fetchResidentById(id: string) {
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/admin/view/resident/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
        credentials: "include",
      },
    );

    if (!res.ok) {
      const message = await res.text();
      throw new Error(message);
    }

    const data = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    throw new Error(`${e}`);
  }
}

export async function adminUpdateResident(
  id: string,
  residentForm: ResidentForm,
) {
  const birthdayValue =
    residentForm.birthday instanceof Date
      ? residentForm.birthday.toISOString()
      : String(residentForm.birthday);

  const formData = new FormData();
  formData.append("firstName", residentForm.firstName.trim());
  formData.append("middleName", residentForm.middleName?.trim() ?? "");
  formData.append("lastName", residentForm.lastName.trim());
  formData.append("gender", residentForm.gender);
  formData.append("birthday", birthdayValue);
  formData.append("address", residentForm.address.trim());
  formData.append("area", residentForm.area);
  formData.append("contactNumber", residentForm.contactNumber?.trim() ?? "");
  formData.append("email", residentForm.email?.trim().toLowerCase() ?? "");

  const file =
    residentForm.image instanceof FileList
      ? residentForm.image.item(0)
      : residentForm.image instanceof File
        ? residentForm.image
        : null;

  if (file) {
    formData.append("image", file);
  }

  //same logic as createResident API
  //sends as multipart file
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/admin/update/resident/${id}`,
      {
        method: "PATCH",
        credentials: "include",
        body: formData,
      },
    );

    const result = (await res.json()) as FormResponse;

    if (!res.ok) {
      //return status: false
      return result;
    }

    //return status: true
    return result;
  } catch (e) {
    console.log(e);
    return { status: false, message: `error: ${e}` } as FormResponse;
  }
}

export async function findUser(id: string): Promise<User | undefined | string> {
  const res = await fetch(
    `http://${domain}:${port}/api/admin/search/user/${id}`,
    {
      headers: { "Content-Type": "application/json" },
      method: "GET",
      credentials: "include",
    },
  );

  if (!res.ok) {
    try {
      const message = await res.text();
      console.log(message);
    } catch (e) {
      console.log(e);
    }
  }

  const user = await res.json();

  return user;
}

export async function deleteResidentRecord(id: string) {
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/admin/delete/resident/${id}`,
      {
        headers: { "Content-Type": "application/json" },
        method: "DELETE",
        credentials: "include",
      },
    );

    if (!res.ok) {
      const message = await res.text();
      return message;
    }

    const message = await res.json();
    return message;
  } catch (e) {
    console.log(e);
  }
}

export async function userPromote(id: string) {
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/admin/update/role/user/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "PATCH",
        credentials: "include",
      },
    );

    const result = (await res.json()) as FormResponse;

    if (!res.ok) {
      return result;
    }

    return result;
  } catch (e) {
    console.log(e);
    return { status: false, message: `error: ${e}` } as FormResponse;
  }
}

export async function checkUserEmail(email: string): Promise<BetterAuthResponse> {
  try {
    //check the email if exist in the database for registration
    const res = await fetch(
      `http://${domain}:${port}/api/admin/check-email/${email}`,
      {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        credentials: "include",
      },
    );

    const result = (await res.json()) as FormResponse;

    //Valid email
    if (!res.ok && res.status === 404) {
      console.log(`${result.message}`);
      return { code: "EMAIL_NOT_FOUND", message: `${result.message}` } as BetterAuthResponse;
    }

    //Invalid email - Internal server error
    if (!res.ok) {
      console.log(`${result.message}`);
      return { code: "INTERNAL_SERVER_ERROR", message: `${result.message}` } as BetterAuthResponse;
    }

    //Email exist - Invalid email
    console.log(`${result.message}`);
    return { code: "EMAIL_EXISTS", message: `${result.message}` } as BetterAuthResponse;
  } catch (e) {
    console.log(e);
    return { code: "INTERNAL_SERVER_ERROR", message: "An error occurred while checking the email." } as BetterAuthResponse;
  }
}
