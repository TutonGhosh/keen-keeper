import React from 'react';

const Banner = () => {
    return (
        <div className='text-center'>
            <div className='flex flex-col justify-center items-center space-y-5'>
                <h1 className='text-5xl font-bold'>Friends to keep close in your life</h1>
                <p className='max-w-129 text-sm text-gray-600 text-center font-normal'>Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
                <button className='text-white btn bg-[#244D3f] border-0 shadow-none'>+ Add a Friend</button>

                <div className='mt-5 grid grid-cols-2 lg:grid-cols-4 gap-5'>
                    <div className='p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl'>
                        <h1 className='text-3xl text-[#244D3f] font-bold'>10</h1>
                        <p className='text-sm text-gray-600 font-normal'>Total Friends</p>
                    </div>
                    <div className='p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl'>
                        <h1 className='text-3xl text-[#244D3f] font-bold'>3</h1>
                        <p className='text-sm text-gray-600 font-normal'>On Track</p>
                    </div>
                    <div className='p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl'>
                        <h1 className='text-3xl text-[#244D3f] font-bold'>6</h1>
                        <p className='text-sm text-gray-600 font-normal'>Need Attention</p>
                    </div>
                    <div className='p-10 space-y-3 text-center bg-[#F8FAFC] rounded-2xl'>
                        <h1 className='text-3xl text-[#244D3f] font-bold'>12</h1>
                        <p className='text-sm text-gray-600 font-normal'>Interactions This Month</p>
                    </div>
                </div>
                <div className="divider"></div>
            </div>
        </div>
    );
};

export default Banner;