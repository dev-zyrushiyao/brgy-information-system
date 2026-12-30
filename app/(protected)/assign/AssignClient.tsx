"use client";

import { searchUser } from "@/app/client-service/adminService";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import { auth } from "@/server/config/betterAuth";
import Role from "@/server/server-utils/constants/role";
import { User } from "@/src/generated/prisma/client";
import { useState } from "react";

export default function AssignClient() {
  const [search, setSearch] = useState<User | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  return (
    <main className="h-full w-full flex flex-col justify-center items-center">
      {search?.id === authSession?.user?.id && (
        <span className="text-yellow-500 font-bold text-xl bg-white p-3 rounded-t-lg">{`You can't promote yourself`}</span>
      )}

      {search && (
        <div className="bg-white flex flex-col p-5 rounded-2xl">
          Search Result:
          <hr />
          <span>User: {search.name}</span>
          <span>ID: {search.id}</span>
          <span>Role: {search.role}</span>
          <button
            className={`p-2 ${search.id === authSession?.user?.id ? "bg-gray-400 text-gray-300" : "bg-amber-300"}`}
            disabled={search.id === authSession?.user?.id}
            onClick={() => console.log}
          >
            {search.role === Role.Administrator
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
            const user = await searchUser(id.trim());
            if (!user) {
              console.log("Not found");
              setSearch(null);
              setErrorMsg("User not found");
              return;
            }

            setSearch(user as User);
            setErrorMsg(null);
          } catch (e) {
            setSearch(null);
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
      </form>
    </main>
  );
}
