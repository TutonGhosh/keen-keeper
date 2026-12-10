'use client';
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { BsChatLeftText } from "react-icons/bs";
import { FiPhoneCall } from "react-icons/fi";
import { IoReturnUpBack, IoVideocamOutline } from "react-icons/io5";
import { MdOutlineArchive, MdWatchLater } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TbBellRinging } from "react-icons/tb";
import { logContext } from "../context/FriendsLogContext";
import { TfiStatsUp } from "react-icons/tfi";
import { FaHome } from "react-icons/fa";


const FriendDetails = ({friendDetails}) => {
  const {picture, name, days_since_contact, next_due_date, tags, status, bio, goal} = friendDetails;

  const { addTimelineEntry } = useContext(logContext);

    return (
      <div className="my-25 p-5">
        <div className="parent flex flex-col lg:grid lg:grid-cols-4 gap-5">
            {/* Profile */}
          <div className="lg:grid lg:row-span-2">
            <div className="card bg-[#F8FAFC] rounded-2xl">
              <figure className="px-10 pt-10">
                <Image
                  src={picture}
                  alt={name}
                  width={80}
                  height={80}
                  className="rounded-full object-cover border-2 border-gray-300 p-0.5"
                />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title text-2xl">{name}</h2>
                <div
                  className={`${status === "On-Track" ? "bg-[#244D3f] text-white" : status === "Almost-Due" ? "bg-[#EFAD44] text-white" : status === "Overdue" ? "bg-[#ef4444] text-white" : ""} badge rounded-full p-4`}
                >
                  {status}
                </div>
                <div className="flex justify-center items-center gap-2 uppercase">
                  <div className="badge bg-[#b4f3c9] text-[#244D3f] font-semibold p-3">
                    {tags[0]}
                  </div>
                  <div className="badge bg-[#b4f3c9] text-[#244D3f] font-semibold p-3">
                    {tags[1]}
                  </div>
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600">{bio}</p>
              </div>
            </div>
          </div>

          {/* Day Since Contact */}
          <div className="">
            <div className="p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl">
              <h1 className="text-xl lg:text-2xl text-[#244D3f] font-bold">
                {days_since_contact}
              </h1>
              <p className="text-base lg:text-lg text-gray-600 font-bold">
                Day Since Contact
              </p>
            </div>
          </div>

          {/* Goal */}
          <div className="">
            <div className="p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl">
              <h1 className="text-xl lg:text-2xl text-[#244D3f] font-bold">{goal}</h1>
              <p className="text-base lg:text-lg text-gray-600 font-bold">Goal (Day)</p>
            </div>
          </div>

          {/* Next Due Date */}
          <div className="">
            <div className="p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl">
              <h1 className="text-xl lg:text-2xl text-[#244D3f] font-bold">
                {next_due_date}
              </h1>
              <p className="text-base lg:text-lg text-gray-600 font-bold">Next Due</p>
            </div>
          </div>

          {/* Relationship Goal */}
          <div className="grid col-span-3">
            <div className="flex justify-between p-5 md:p-10 md:py-10 bg-[#F8FAFC] rounded-2xl">
              <div className="space-y-5">
                <h1 className="text-lg md:text-3xl text-[#244D3f] font-bold">
                  Relationship Goal
                </h1>
                <p className="text-sm md:text-lg text-gray-500 font-medium">
                  Connect Every <span className="text-black font-bold">30 Days</span>
                </p>
              </div>
              <div>
                <button className="btn text-sm h-auto md:text-base border-2 border-[#244D3f] shadow-none">
                  Edit
                </button>
              </div>
            </div>
          </div>

          {/* CALL, TEXT, VIDEO */}
          <div className="grid col-start-2 col-span-3 row-span-1">
            <div className="bg-[#F8FAFC] rounded-2xl p-5 md:p-10 space-y-5">
              <div>
                <h1 className="text-lg md:text-3xl text-[#244D3f] font-bold">
                  Quick Check-In
                </h1>
              </div>
              <div className="grid grid-cols-3 gap-5">
                <div onClick={() => addTimelineEntry('Call', friendDetails)} className="btn flex flex-col text-center bg-white rounded-lg p-5 md:p-10 border-2">
                  <h1 className="text-2xl md:text-3xl text-[#244D3f] font-bold">
                    <FiPhoneCall />
                  </h1>
                  <p className="hidden md:flex text-sm md:text-base text-[#244D3f] font-bold">CALL</p>
                </div>
                <div onClick={() => addTimelineEntry('Text', friendDetails)} className="btn flex flex-col text-center bg-white rounded-lg p-5 md:p-10 border-2">
                  <h1 className="text-2xl md:text-3xl text-[#244D3f] font-bold">
                    <BsChatLeftText />
                  </h1>
                  <p className="hidden md:flex text-sm md:text-base text-[#244D3f] font-bold">TEXT</p>
                </div>
                <div onClick={() => addTimelineEntry('Video', friendDetails)} className="btn flex flex-col text-center bg-white rounded-lg p-5 md:p-10 border-2">
                  <h1 className="text-2xl md:text-3xl text-[#244D3f] font-bold">
                    <IoVideocamOutline />
                  </h1>
                  <p className="hidden md:flex text-sm md:text-base text-[#244D3f] font-bold">VIDEO</p>
                </div>
              </div>
            </div>
          </div>

          {/* Snooze, Archive, Delete */}
          <div className="col-start-1 row-start-3 space-y-5">
            <div className="btn bg-[#F8FAFC] w-full shadow-none border-2">
              <h1 className="flex items-center justify-center gap-2">
                <TbBellRinging className="text-lg" /> Snooze 2 Weeks
              </h1>
            </div>
            <div className="btn bg-[#F8FAFC] w-full shadow-none border-2">
              <h1 className="flex items-center justify-center gap-2">
                <MdOutlineArchive className="text-lg" />
                Archive
              </h1>
            </div>
            <div className="btn bg-[#F8FAFC] w-full shadow-none border-2">
              <h1 className="flex items-center justify-center gap-2 text-red-500">
                <RiDeleteBin6Line className="text-lg" />
                Delete
              </h1>
            </div>
          </div>
        </div>

        <div className="my-15 flex flex-wrap justify-center items-center gap-5">
          <Link href="/" className="btn border-0 shadow-none rounded-lg text-xl lg:text-2xl text-white font-bold bg-[#244D3f] lg:p-7"><FaHome/>Home</Link>
          <Link href="/timeline" className="btn border-0 shadow-none rounded-lg text-xl lg:text-2xl text-white font-bold bg-[#244D3f] lg:p-7"><MdWatchLater/>Timeline</Link>
          <Link href="/stats" className="btn border-0 shadow-none rounded-lg text-xl lg:text-2xl text-white font-bold bg-[#244D3f] lg:p-7"><TfiStatsUp/>Stats</Link>
        </div>
      </div>
    );
};

export default FriendDetails;