import React, { use } from 'react';
import Image from 'next/image';

const FriendCard = ({friend}) => {
    const {picture, name, days_since_contact, tags, status} = friend;
    return (
      <div>
        <div className="card bg-base-100 border-2 border-gray-100 ">
          <figure className="px-10 pt-10">
            <Image
            src={picture}
            alt={name}
            width={80}
            height={80}
            className='rounded-full object-cover border-2 border-gray-300 p-0.5'
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title text-2xl">{name}</h2>
            <p className='text-sm font-regular text-gray-500'>{days_since_contact} Day ago</p>
            <div className='flex justify-center items-center gap-2 uppercase my-1'>
                <div className="badge bg-[#b4f3c9] text-[#244D3f] font-semibold p-3">{tags[0]}</div>
                <div className="badge bg-[#b4f3c9] text-[#244D3f] font-semibold p-3">{tags[1]}</div>
            </div>
            <div className={`${status === 'On-Track' ? 'bg-[#244D3f] text-white' : status === 'Almost-Due' ? 'bg-[#EFAD44] text-white' : status === 'Overdue' ? 'bg-[#ef4444] text-white' : ''} badge rounded-full p-4 my-2`}>{status}</div>
            <div className="card-actions">
              {/* <button className="btn btn-primary">Buy Now</button> */}
            </div>
          </div>
        </div>
      </div>
    );
};

export default FriendCard;