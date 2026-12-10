'use client';
import { SlCallOut } from 'react-icons/sl';
// import Image from 'next/image';
import { logContext } from '../context/FriendsLogContext';
import { useContext } from 'react';
import { IoVideocamOutline } from 'react-icons/io5';
import { FiPhoneCall } from 'react-icons/fi';
import { BsChatLeftText } from 'react-icons/bs';

const Timeline = () => {
    const {timelineData} = useContext(logContext);
    console.log(timelineData);
    return (
      <div className="my-27 md:my-25 p-5 md:max-w-4/5 md:mx-auto">
          <h1 className="text-2xl font-bold">Timeline</h1>

        {timelineData.length === 0 && 
        <div className='my-10 h-100 p-5 md:p-20 rounded-xl bg-[#F8FAFC] flex justify-center items-center'>
            <h1 className="text-xl md:text-2xl font-bold text-[#244D3f]">No Activity Yet!</h1>    
        </div>}

        <div className="my-5">
          <div className="my-5 space-y-3">
            {timelineData.map((timeline) => (
              <div
                className="flex items-center gap-5 bg-[#F8FAFC] p-3 rounded-xl"
                key={timeline.id}
              >
                <div className="text-2xl text-[#244D3f] bg-white p-5 rounded-full flex items-center justify-center">
                  {timeline.type === "Call" ? (
                    <FiPhoneCall />
                  ) : timeline.type === "Text" ? (
                    <BsChatLeftText />
                  ) : timeline.type === "Video" ? (
                    <IoVideocamOutline />
                  ) : (
                    ""
                  )}
                </div>
                <div>
                  <h1 className='text-lg text-[#244D3f]'>
                    <span className="font-bold">{timeline.type}</span> with{" "}
                    {timeline.friend.name}
                  </h1>
                  <p className='text-gray-500'>{timeline.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
};

export default Timeline;