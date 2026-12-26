"use client";

import useAuthStore from "@/app/store/useAuthStore";

export default function Page() {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  return <main>Hello</main>;
}
