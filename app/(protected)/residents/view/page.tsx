"use client";

import { fetchResidents } from "@/app/client-service/staffService";
import InformationCard from "@/app/components/InformationCard";
import useAuthStore from "@/app/store/useAuthStore";
import { Resident } from "@/src/generated/prisma/client";
import { Divide } from "lucide-react";
import { useEffect, useState } from "react";
import { Slide, ToastContainer } from "react-toastify";

export default function ViewResidentPage() {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  //state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [residents, setResidents] = useState<Resident[] | []>([]);
  const [selectedResident, setSelectedResident] = useState<Resident | null>(
    null,
  );

  useEffect(() => {
    async function getResidents() {
      try {
        const data = await fetchResidents();
        setResidents(data);
      } catch (e) {
        console.log(e);
      }
    }

    getResidents();
  }, [residents]);

  const filteredResident = residents.filter(
    (fr) =>
      fr.name.toLocaleLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      fr.area
        .toLocaleLowerCase()
        .includes(searchQuery.trim().toLocaleLowerCase()),
  );

  return (
    <main className="flex lg:flex-row flex-col  gap-5">
      <div className="flex flex-col max-h-[80vh] h-fit w-full gap-2 ">
        <div className="flex md:flex-row flex-col justify-between md:items-end items-start ">
          <h4>View Resident</h4>
          <div className="md:w-80 w-full">
            <span className="md:text-xl text-lg pr-5">Search:</span>
            <input
              type="text"
              placeholder="Juan Dela Cruz"
              onChange={(e) => {
                //filter the overall data
                const textInput = e.currentTarget.value;
                setSearchQuery(textInput);
              }}
              className="bg-white border-2 rounded-sm px-2 py-3 w-full"
            />
          </div>
        </div>

        <div className="wrapper lg:h-full w-full overflow-hidden">
          <div className="flex flex-row border bg-gray-800 text-white ">
            <div className="w-1/2 border-r p-1">Name</div>
            <div className="w-1/2 p-1">Location</div>
          </div>
          <div
            className={`bg-white w-full md:h-full sm:h-fit sm:max-h-full  ${filteredResident.length && "overflow-y-scroll"}`}
          >
            {filteredResident.length ? (
              filteredResident.map((resident, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row hover:bg-sky-200 pl-3"
                    onClick={() => {
                      setSelectedResident(resident);
                    }}
                  >
                    <div className="w-1/2 border-r p-1 ">{resident.name}</div>
                    <div className="w-1/2 p-1">{resident.area}</div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col justify-center items-center h-full hover:bg-sky-200 pl-3 ">
                <h4 className="text-gray-500">No Records Found</h4>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="wrapper md:h-auto w-full h-full flex flex-col justify-end items-center">
        {/* information card */}
        {selectedResident && (
          <InformationCard residentInfo={selectedResident} />
        )}
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        transition={Slide}
      />
    </main>
  );
}
