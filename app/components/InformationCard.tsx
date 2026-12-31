import { Resident } from "@/src/generated/prisma/client";
import { formatDate } from "../client-utils/date";
import Image from "next/image";
import PrimaryButton from "./PrimaryButton";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import useAuthStore from "../store/useAuthStore";
import Role from "@/server/server-utils/constants/role";
import { useRouter } from "next/navigation";
import { deleteResidentRecord } from "../client-service/adminService";
import { toast } from "react-toastify";

type InformationCardProp = {
  residentInfo: Resident;
};

export default function InformationCard({ residentInfo }: InformationCardProp) {
  const birthday = formatDate(residentInfo.birthday);

  const router = useRouter();

  //Zustand state
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  async function handleDelete(id: string) {
    const confirm = window.confirm("Do you want to delete this record");
    if (!confirm) return;

    // Toastify
    const toastLoading = toast.loading("Deleting record...");

    try {
      const result = await deleteResidentRecord(id);

      toast.update(toastLoading, {
        render: result.message,
        type: result.status ? "success" : "error",
        isLoading: false,
        autoClose: 2000,

      });
    } catch (e) {
      throw new Error(`${e}`);
    }
  }

  return (
    <div className="information-card border lg:p-10 rounded-sm bg-white h-full w-full md:w-100 p-5">
      <h3>Information</h3>
      {residentInfo.image ? (
        <div className="image bg-gray-300 md:w-80 md:h-80 w-30 h-30 relative z-0">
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
        <span className="">{residentInfo.address}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold shrink-0">Area:</span>
        <span className="min-w-0 break-all">{residentInfo.area}</span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Contact Number:</span>
        <span>
          {residentInfo.contactNumber ? residentInfo.contactNumber : "N/A"}
        </span>
      </div>
      <div className="text-xl flex flex-row gap-2">
        <span className="font-semibold">Email:</span>
        <span className="hover:underline hover:text-blue-800">
          {residentInfo.email ? (
            <a href={`${residentInfo.email}`}>{residentInfo.email}</a>
          ) : (
            <span>N/A</span>
          )}
        </span>
      </div>
      {authSession?.user?.role === Role.Administrator && (
        <div className="flex flex-row gap-10 justify-around p-2">
          <span
            className="flex flex-row bg-blue-400 rounded-2xl p-5 cursor-pointer"
            onClick={() => {
              router.push(`/residents/update/${residentInfo.id}`);
            }}
          >
            <FaRegEdit size={24} />
            Edit
          </span>
          <span
            className="flex flex-row bg-red-400 rounded-2xl p-5"
            onClick={() => {
              handleDelete(residentInfo.id);
            }}
          >
            <MdDelete size={24} />
            Delete
          </span>
        </div>
      )}
    </div>
  );
}
