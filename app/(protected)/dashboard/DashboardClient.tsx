"use client";

import { userSignOut } from "@/app/client-service/signOut";
import AuthSession from "@/app/client-utils/types/auth-session";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import brgyLogo from "@/public/brgy_logo.png";
import Image from "next/image";
import { AiOutlineUserAdd } from "react-icons/ai";
import { AiTwotoneIdcard } from "react-icons/ai";
import { AiOutlineLogout } from "react-icons/ai";
import { AiOutlineMenu } from "react-icons/ai";
import { AiOutlineStar } from "react-icons/ai";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type AuthSessionProp = {
  session: AuthSession;
};

type NavMenu = { icon: React.ReactNode; label: string; link: string };

const navMenu: NavMenu[] = [
  { icon: <AiOutlineUserAdd size={24} />, label: "Add Resident", link: "/" },
  { icon: <AiTwotoneIdcard size={24} />, label: "View Residents", link: "/" },
  { icon: <AiOutlineStar size={24} />, label: "Assign Role", link: "/" },
  { icon: <AiOutlineLogout size={24} />, label: "Logout", link: "/" },
];

gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies

function DashboardClient({ session }: AuthSessionProp) {
  const router = useRouter();

  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  useEffect(() => {
    updateAuthSession(session);
  }, [session]);

  async function handleSignOut() {
    userSignOut();

    router.replace("/login");
    router.refresh();
  }

  const [collapsed, setCollapsed] = useState<boolean>(false);

  //gsap animation
  const container = useRef<HTMLDivElement | null>(null);
  //gsap hook
  const { contextSafe } = useGSAP(() => {}, { scope: container });

  const handleNavbarClick = () => {
    //animation
    const context = contextSafe(() => {
      const nav = container.current?.querySelector("nav");
      const iconWrapper = container.current?.querySelector(".icon-wrapper");
      const collapsedMenuWrapper = container.current?.querySelector(
        ".collapsed-menu-wrapper",
      );
      if (!nav || !iconWrapper || !collapsedMenuWrapper) return;

      gsap
        .timeline()
        .to(nav, { x: collapsed ? 0 : -270 })
        .to(iconWrapper, { rotate: collapsed ? 0 : 90 }, "<")
        .to(collapsedMenuWrapper, { autoAlpha: collapsed ? 0 : 1 }, "<");
      setCollapsed(!collapsed);
    });

    //execute gsap animation
    context();
  };

  return (
    <main className="flex flex-row">
      <div ref={container} className="w-32.5 relative ">
        <nav className="bg-blue-200 w-100 h-dvh flex flex-row p-10 fixed ">
          <div className="h-full p-5 flex flex-col gap-7">
            <div className="title-wrapper flex flex-row items-center gap-5">
              <div className="image-wrapper relative">
                <Image
                  src={brgyLogo}
                  alt="brgy-cinco-logo"
                  loading="eager"
                  height={24 * 2}
                  width={24 * 2}
                  className="object-cover inset-0"
                />
              </div>
              <h5>Information System</h5>
            </div>
            <section className="greetings">
              <span className="lg:text-2xl text-xl">Good Day!</span>
              {authSession && (
                <div>
                  <h4>{authSession.user?.name}</h4>
                  <h6>{authSession.user?.role}</h6>
                </div>
              )}
            </section>
            <section className="menu-wrapper flex flex-col gap-3 ">
              {navMenu.map((menu, index) => {
                return (
                  <Link key={index} href={menu.link}>
                    <div className="flex flex-row gap-2 items-center">
                      {menu.icon}
                      <span className="text-xl">{menu.label}</span>
                    </div>
                  </Link>
                );
              })}
            </section>
          </div>
          <div className="collapsed-menu flex flex-col justify-start h-full w-fit py-5  ">
            <div
              className="icon-wrapper bg-yellow-200/80 rounded-2xl w-fit h-fit inline p-5 cursor-pointer"
              onClick={handleNavbarClick}
            >
              <AiOutlineMenu size={24} />
            </div>
            <div className="collapsed-menu-wrapper invisible flex flex-col justify-center items-center gap-10 h-full w-full">
              {navMenu.map((menu, index) => {
                return (
                  <Link href={menu.link} key={index}>
                    <div
                      title={menu.label}
                      className="border border-gray-200 rounded-2xl p-5 bg-white"
                    >
                      {menu.icon}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      <div className="right-side text-8xl bg-blue-300 w-full min-h-dvh p-10">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi dolorem
        facilis nulla rerum modi eligendi iusto placeat nemo quae error debitis
        tempora exercitationem beatae harum ipsum neque, officia earum! Hic.
        Animi, atque quis! Omnis non deleniti, beatae vero facilis aspernatur,
        dolore laboriosam magni saepe sint nesciunt qui dignissimos architecto,
        neque molestias corrupti cumque perspiciatis odit provident ducimus
        odio? Sint quis error animi maxime, placeat facere est distinctio. Omnis
        esse cum cupiditate vero consequuntur, molestiae ea iste adipisci unde
        magni explicabo ipsum. Minima veniam quae, eum earum facere sunt,
      </div>
    </main>
  );
}

export default DashboardClient;
