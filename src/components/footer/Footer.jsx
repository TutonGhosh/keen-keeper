import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare, FaInstagramSquare, FaRegCopyright } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const footer = () => {
    return (
        <div className='bg-[#244D3F] h-100'>
            <div className="h-full flex flex-col justify-center item-center">
                <div className="flex flex-col justify-center items-center space-y-5 p-2">
                    <h1 className="text-3xl md:text-5xl text-[#F8FAFC] font-extrabold">Keen<span className="font-semibold">Keeper</span></h1>
                    <p className="text-[#F8FAFC] text-center text-sm">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
                    <p className="text-xl md:text-2xl text-[#F8FAFC]">Social Links</p>
                    <div className="flex items-center gap-5">
                        <Link href="https://www.facebook.com" target="_blank"><FaFacebookSquare className="text-4xl text-[#F8FAFC]"/></Link>
                        <Link href="https://www.instagram.com" target="_blank"><FaInstagramSquare className="text-4xl text-[#F8FAFC]"/></Link>
                        <Link href="https://www.x.com" target="_blank"><FaSquareXTwitter className="text-4xl text-[#F8FAFC]"/></Link>
                    </div>
                </div>
                <div className="mt-10 text-sm flex flex-wrap justify-center md:justify-between items-center gap-5 px-1 md:px-10">
                    <p className="flex items-center gap-1 text-[#F8FAFC]"><FaRegCopyright/> 2026 KeenKeeper. All Rights Reserved.</p>
                    <ul className="flex flex-wrap gap-5 text-[#F8FAFC]">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Cookies</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default footer;