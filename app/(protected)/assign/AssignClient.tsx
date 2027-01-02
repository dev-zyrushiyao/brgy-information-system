"use client";

import { findUser, userPromote } from "@/app/client-service/adminService";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import { auth } from "@/server/config/betterAuth";
import Role from "@/server/server-utils/constants/role";
import { User } from "@/src/generated/prisma/client";
import { useState } from "react";
import { Slide, toast, ToastContainer } from "react-toastify";

export default function AssignClient() {
  const [searchUser, setSearchUser] = useState<User | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  return (
    <main className="h-full w-full flex flex-col justify-center items-center">
      {searchUser && searchUser.id === authSession?.user?.id && (
        <span className="text-yellow-500 font-bold text-xl bg-white p-3 rounded-t-lg">{`You can't promote yourself`}</span>
      )}

      {searchUser && (
        <div className="bg-white flex flex-col p-5 rounded-2xl">
          Search Result:
          <hr />
          <span>User: {searchUser.name}</span>
          <span>ID: {searchUser.id}</span>
          <span>Role: {searchUser.role}</span>
          <button
            className={`p-2 ${searchUser.id === authSession?.user?.id ? "bg-gray-400 text-gray-300" : "bg-amber-300"} cursor-pointer`}
            disabled={searchUser.id === authSession?.user?.id}
            onClick={async () => {
              if (!searchUser) {
                return;
              }

              const loadingToastId = toast.loading("Updating user role..");

              const result = await userPromote(searchUser.id);

              toast.update(loadingToastId, {
                render: `${result.message}`,
                type: result.status ? "success" : "error",
                isLoading: false,
                autoClose: 1000,
                onClose: () => setSearchUser(null),
              });
            }}
          >
            {searchUser.role === Role.Administrator
              ? "Demote to Staff"
              : "Promote to Admin"}
          </button>
        </div>
      )}

      <h4 className="py-3">Assign Role</h4>
      <form
        action={async (formData) => {
          const id = formData.get("user-id") as string | null;
          if (!id) return;

          try {
            const user = await findUser(id.trim());
            if (!user) {
              console.log("Not found");
              setSearchUser(null);
              setErrorMsg("User not found");
              return;
            }

            setSearchUser(user as User);
            setErrorMsg(null);
          } catch (e) {
            setSearchUser(null);
            setErrorMsg("User not found");
          }
        }}
        className="flex flex-col items-center gap-2"
      >
        {errorMsg && (
          <span className="text-red-500 font-semibold">{errorMsg}</span>
        )}
        <input
          name="user-id"
          type="text"
          title="Identification Number"
          placeholder="Identification Number"
          className="w-75 bg-white text-sm"
        />

        <PrimaryButton label="Search User" type="submit" onClick={() => {}} />
        <ToastContainer
          position="bottom-right"
          autoClose={2000}
          transition={Slide}
        />
      </form>
    </main>
  );
}
