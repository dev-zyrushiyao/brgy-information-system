import { Resident } from "@/src/generated/prisma/client";
import { formatDate } from "../client-utils/date";
import Image from "next/image";

type InformationCardProp = {
  residentInfo: Resident;
};

export default function InformationCard({ residentInfo }: InformationCardProp) {
  const birthday = formatDate(residentInfo.birthday);
  return (
    <div className="information-card border lg:p-10 rounded-sm bg-white w-fit p-3">
      <h3>Information</h3>
      {residentInfo.image ? (
        <div className="image bg-gray-300 md:w-80 md:h-80 w-30 h-30 relative">
          <Image
            src={residentInfo.image}
            alt="resident-image"
            sizes="(max-width: 768px) 120px, 320px"
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="image bg-gray-300 md:w-80 md:h-80 w-30 h-30"></div>
      )}

      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Name:</span>
        <span>{residentInfo.name}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Gender:</span>
        <span>{residentInfo.gender}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Birthday:</span>
        <span>{birthday}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Address:</span>
        <span>{residentInfo.address}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Area:</span>
        <span>{residentInfo.area}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Contact Number:</span>
        <span>{residentInfo.contactNumber}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Email:</span>
        <span className="hover:underline hover:text-blue-800">
          <a href={`${residentInfo.email}`}>{residentInfo.email}</a>
        </span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Current Resident:</span>
        <span>True</span>
      </div>
    </div>
  );
}
