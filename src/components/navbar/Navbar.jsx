'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChartPie, FaHome } from "react-icons/fa";
import { MdWatchLater } from "react-icons/md";
import { RiTimeLine } from "react-icons/ri";
import { TfiStatsUp } from "react-icons/tfi";

const Navbar = () => {
    const pathName = usePathname()
    const links = 
    <>
        <li><Link href="/" className={`${pathName === "/" ? 'bg-[#244D3F] text-white' : 'bg-none text-gray-700' } text-base`}><FaHome/>Home</Link></li>
        <li><Link href="/timeline" className={`${pathName === "/timeline" ? 'bg-[#244D3F] text-white' : 'bg-none text-gray-700'} text-base`}><MdWatchLater/>Timeline</Link></li>
        <li><Link href="/stats"  className={`${pathName === "/stats" ? 'bg-[#244D3F] text-white' : 'bg-none text-gray-700'} text-base`}><TfiStatsUp/>Stats</Link></li>
    </>
    return (
      <div>
        <div className="navbar bg-base-100 md:px-10">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost md:hidden"
              >
                <svg
                  aria-label="Menu"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>
            <h1 className="text-3xl text-[#1F2937] font-extrabold p-2 px-1">Keen<span className="font-semibold text-[#244D3F]">Keeper</span></h1>
          </div>
          <div className="navbar-end hidden md:flex">
            <ul className="menu menu-horizontal px-1 space-x-2 fone-black">
              {links}
            </ul>
          </div>
        </div>
      </div>
    );
};

export default Navbar;