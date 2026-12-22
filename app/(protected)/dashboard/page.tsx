"use client";

import { userSignOut } from "@/app/client-service/signOut";
import PrimaryButton from "@/app/components/PrimaryButton";
import { useRouter } from "next/navigation";

import React from "react";

export default function DashboardPage() {
  const router = useRouter();
  return (
    <div>
      DashboardPage
      <PrimaryButton
        type="button"
        label="Sign out"
        onClick={async () => {
          userSignOut();

          router.replace("/login");
          router.refresh();
        }}
      />
    </div>
  );
}
