"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { userSignOut } from "../client-service/signOut";
import Link from "next/link";
import {
  AiOutlineLogout,
  AiOutlineMenu,
  AiOutlineStar,
  AiOutlineTeam,
  AiOutlineUserAdd,
  AiTwotoneIdcard,
  AiFillHome,
} from "react-icons/ai";
import Image from "next/image";
import brgyLogo from "@/public/brgy_logo.png";
import useAuthStore from "../store/useAuthStore";
import Role from "@/server/server-utils/constants/role";
import { getServerSession } from "../client-service/serverSession";
import AuthSession from "../client-utils/types/auth-session";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import maskChar from "../client-utils/mask";
import { Slide, toast, ToastContainer } from "react-toastify";

type NavMenu = {
  icon: React.ReactNode;
  label: string;
  link?: string | null;
  role: Role[];
};

const navMenu: NavMenu[] = [
  {
    icon: <AiFillHome size={24} />,
    label: "Dashboard",
    link: "/dashboard",
    role: [Role.Administrator, Role.Staff],
  },
  {
    icon: <AiOutlineUserAdd size={24} />,
    label: "Add Resident",
    link: "/residents/new",
    role: [Role.Administrator],
  },
  {
    icon: <AiTwotoneIdcard size={24} />,
    label: "View Residents",
    link: "/residents/view",
    role: [Role.Administrator, Role.Staff],
  },
  {
    icon: <AiOutlineStar size={24} />,
    label: "Assign Role",
    link: "/",
    role: [Role.Administrator],
  },
  {
    icon: <AiOutlineTeam size={24} />,
    label: "Register",
    link: "/registration",
    role: [Role.Administrator],
  },
  {
    icon: <AiOutlineLogout size={24} />,
    label: "Logout",
    role: [Role.Administrator, Role.Staff],
  },
];

//Gsap Plugin
gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies

type AuthSessionProp = {
  session: AuthSession;
};

export default function NavBar({ session }: AuthSessionProp) {
  const router = useRouter();

  const userRole = session?.user?.role;
  const visibleMenu = userRole
    ? navMenu.filter((menu) => menu.role.includes(userRole as Role))
    : [];

  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  //state
  const [hidden, setHidden] = useState<boolean>(true);

  useEffect(() => {
    //saves the session as state
    //session state to be used in (protected)/page to prevent fetching on each page
    if (!session) {
      throw new Error(`Session is not found`);
    }

    updateAuthSession(session);
  }, [session, updateAuthSession]);

  async function handleSignOut() {
    userSignOut();
    router.replace("/login");
    router.refresh();
  }

  const [collapsed, setCollapsed] = useState<boolean>(true);

  //gsap animation
  const container = useRef<HTMLDivElement | null>(null);
  const iconWrapperRef = useRef<HTMLDivElement | null>(null);
  const collapsedMenuWrapperRef = useRef<HTMLDivElement | null>(null);
  const mobileTitleRef = useRef<HTMLDivElement | null>(null);

  //gsap hook
  const { contextSafe } = useGSAP(
    () => {
      if (!iconWrapperRef || !collapsedMenuWrapperRef || !mobileTitleRef)
        return;
      if (collapsed) {
        gsap.set(container.current, { x: collapsed ? -270 : 0, opacity: 1 });
        gsap.set(iconWrapperRef.current, { rotate: collapsed ? 90 : 0 });
        gsap.set(collapsedMenuWrapperRef.current, {
          autoAlpha: collapsed ? 1 : 0,
        });
        gsap.set(mobileTitleRef.current, { autoAlpha: collapsed ? 1 : 0 });
      }
    },
    { scope: container },
  );

  //animation
  const handleNavbarClick = () => {
    //state update
    const nextCollapsed = !collapsed;
    setCollapsed(nextCollapsed);

    const context = contextSafe(() => {
      gsap
        .timeline()
        .to(container.current, { x: nextCollapsed ? -270 : 0 }) //nav wrapper
        .to(iconWrapperRef.current, { rotate: nextCollapsed ? 90 : 0 }, "<")
        .to(
          collapsedMenuWrapperRef.current,
          {
            autoAlpha: nextCollapsed ? 1 : 0,
          },
          "<",
        )
        .to(mobileTitleRef.current, { autoAlpha: nextCollapsed ? 1 : 0 }, "<");
    });

    //execute gsap animation
    context();
  };

  return (
    <div ref={container} className="opacity-0 h-dvh fixed">
      <nav className="bg-blue-200 w-100 h-full  flex flex-row p-7 ">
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
            {session && (
              <div>
                <h4>
                  {session.user?.firstName} {session.user?.lastName}
                </h4>
                <h6>{session.user?.role}</h6>
                <div className="py-5">
                  <span className="font-semibold">Identification Number:</span>
                  <div className="flex flex-row gap-3 h-fit w-50 ">
                    <span
                      className="hover:bg-blue-800 hover:text-white text-sm flex flex-col justify-center break-all cursor-pointer p-2"
                      title="copy ID"
                      onClick={() => {
                        if (!session.user?.id) return;
                        navigator.clipboard.writeText(session.user?.id);
                        toast.info("ID Copied");
                      }}
                    >
                      {hidden
                        ? maskChar(
                            session.user ? session.user.id : `NO ID TO DISPLAY`,
                          )
                        : session.user?.id}
                    </span>
                    <span
                      className="flex flex-col justify-center"
                      onClick={() => {
                        setHidden(!hidden);
                      }}
                    >
                      {hidden ? (
                        <IoIosEyeOff size={24} title="unmask" />
                      ) : (
                        <IoIosEye size={24} title="mask" />
                      )}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>
          <section className="menu-wrapper flex flex-col gap-7 ">
            {visibleMenu.map((menu, index) =>
              menu.link ? (
                <Link key={index} href={menu.link}>
                  <div className="flex flex-row gap-2 items-center">
                    {menu.icon}
                    <span className="text-xl">{menu.label}</span>
                  </div>
                </Link>
              ) : (
                <div
                  key={index}
                  className="flex flex-row gap-2 items-center cursor-pointer"
                  onClick={handleSignOut}
                >
                  {menu.icon}
                  <span className="text-xl">{menu.label}</span>
                </div>
              ),
            )}
          </section>
        </div>
        <div className="small-menu flex flex-col justify-start items-center h-full w-fit py-5  ">
          <div
            ref={iconWrapperRef}
            className="icon-wrapper bg-yellow-200/80 rounded-2xl w-fit h-fit inline p-5 cursor-pointer"
            onClick={handleNavbarClick}
          >
            <AiOutlineMenu size={24} />
          </div>
          <p
            ref={mobileTitleRef}
            className="mobile-title text-sm  text-center  py-5"
          >
            Information System
          </p>
          <div
            ref={collapsedMenuWrapperRef}
            className="collapsed-menu-wrapper invisible flex flex-col justify-center items-center gap-10 h-full w-full "
          >
            {visibleMenu.map((menu, index) =>
              menu.link ? (
                <Link key={index} href={menu.link} title={menu.label}>
                  <div className="flex flex-row gap-2 items-center bg-white p-5 rounded-2xl hover:bg-blue-500 hover:text-white">
                    {menu.icon}
                  </div>
                </Link>
              ) : (
                <div
                  key={index}
                  className="flex flex-row gap-2 items-center bg-white p-5 rounded-2xl hover:bg-blue-500 hover:text-white"
                  onClick={handleSignOut}
                  title={menu.label}
                >
                  {menu.icon}
                </div>
              ),
            )}
          </div>
        </div>
      </nav>
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        transition={Slide}
      />
    </div>
  );
}
