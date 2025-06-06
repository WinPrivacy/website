"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { usePathname } from "next/navigation"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    return (
        <header className="border-1 rounded border-[#EA5600] mb-5 mt-3">
            <div className="flex flex-wrap items-center justify-between mx-auto">
                <div className="flex space-x-2 items-center px-2 py-6 xl:py-0 ml-2">
                    <Link href="/">
                        <Image className="w-auto" src="/logo.svg" alt="logo" width={250} height={48} priority />
                    </Link>
                    <div className="hidden xl:block border-l-1 border-r-1 border-[#EA5600] p-2">
                        <Image src="/frame.svg" alt="logo" width={500} height={100} priority />
                    </div>
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    data-collapse-toggle="navbar-default"
                    type="button"
                    className="mr-4 inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                    aria-controls="navbar-default"
                    aria-expanded="false"
                >
                    <span className="sr-only">Open main menu</span>
                    <svg
                        className="w-5 h-5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 17 14"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M1 1h15M1 7h15M1 13h15"
                        />
                    </svg>
                </button>
                <div className={`${isOpen ? "block" : "hidden"} w-full md:px-6 md:block md:w-auto`} id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 border-t md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 border-[#EA5600] md:pl-0">
                        <li>
                            <Link
                                href="/about"
                                className={`${pathname === "/about" ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                            >
                                About us
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/community"
                                className={`${pathname === "/community" ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                            >
                                Community
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/resources"
                                className={`${pathname === "/resources" ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                            >
                                Resources
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/getInvolved"
                                className={`${pathname === "/getInvolved" ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                            >
                                Get involved
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/events"
                                className={`${pathname === "/events" ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                            >
                                Events
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}
