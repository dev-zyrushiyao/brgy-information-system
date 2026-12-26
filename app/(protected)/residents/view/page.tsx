"use client";

import useAuthStore from "@/app/store/useAuthStore";
import { useState } from "react";

export default function ViewResidentPage() {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <main className="flex lg:flex-row flex-col md:gap-0 gap-5">
      <div className="flex flex-col h-[80vh] w-full gap-2 ">
        <div className="flex md:flex-row flex-col justify-between items-center ">
          <h4>View Resident</h4>
          <div className="bg-amber-100">
            <span className="md:text-xl text-lg pr-5">Search:</span>
            <input
              type="text"
              placeholder="Juan Dela Cruz"
              onChange={(e) => {
                //filter the overall data
                //refactor it once there is a data to be filtered
                const textInput = e.currentTarget.value;
                setSearchQuery(textInput);

                console.log(searchQuery);
              }}
              className="bg-white border-2 rounded-sm px-2 py-3 w-full"
            />
          </div>
        </div>

        <div className="wrapper md:h-full h-full w-full overflow-hidden">
          <div className="flex flex-row border bg-gray-800 text-white ">
            <div className="w-1/2 border-r p-1">Name</div>
            <div className="w-1/2 p-1">Location</div>
          </div>
          <div className="bg-white w-full h-full overflow-y-scroll  ">
            {Array.from({ length: 30 }, (_, index) => {
              return (
                <div
                  key={index}
                  className="flex flex-row hover:bg-sky-200 pl-3"
                >
                  <div className="w-1/2 border-r p-1 ">Zyrus Hiyao</div>
                  <div className="w-1/2 p-1">Dennis 1</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrapper md:h-auto w-full h-full flex flex-col justify-end items-center">
        <div className="information-card border lg:p-10 rounded-sm bg-white w-fit p-3">
          <h3>Information</h3>
          <div className="image bg-gray-300 md:w-80 md:h-80 w-30 h-30"></div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Name:</span>
            <span>Zyrus Hiyao</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Gender:</span>
            <span>Male</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Birthday:</span>
            <span>Jan 1, 1990</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Address:</span>
            <span>Mulawin St , 1234 Lot 11</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Area:</span>
            <span>Dennis 1</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Contact Number:</span>
            <span>091512345678</span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Email:</span>
            <span className="hover:underline hover:text-blue-800">
              <a href="mailto:test@email.com">test@email.com</a>
            </span>
          </div>
          <div className="text-xl flex flex-row gap-2">
            <span className="font-semibold">Current Resident:</span>
            <span>True</span>
          </div>
        </div>
      </div>
    </main>
  );
}
