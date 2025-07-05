"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    // Automatically close overlay on resize to md and up
    useEffect(() => {
        function handleResize() {
            if (window.innerWidth >= 768) {
                setIsOpen(false)
            }
        }
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const navItems = [
        { href: "/about", label: "About us" },
        { href: "/community", label: "Community" },
        { href: "/resources", label: "Resources" },
        { href: "/getInvolved", label: "Get involved" },
        { href: "/events", label: "Events" }
    ]

    return (
        <header className="border-1 rounded border-[#EA5600] mb-5 mt-3">
            <div className="flex flex-wrap items-center justify-between mx-auto">
                <div className="flex space-x-2 items-center py-6 xl:py-0 ml-4">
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
                {isOpen ? (
                    <div className="fixed inset-0 z-50 bg-[#111111] flex flex-col w-full h-full md:static md:bg-transparent md:w-auto md:h-auto md:justify-start md:items-start px-4">
                        <div className="border-1 rounded border-[#EA5600] mb-5 mt-3 w-full h-full flex flex-col">
                            <header className="border-b border-[#EA5600] w-full">
                                <div className="flex flex-wrap items-center justify-between mx-auto">
                                    <div className="flex space-x-2 items-center py-6 xl:py-0 ml-4">
                                        <Link href="/">
                                            <Image
                                                className="w-auto"
                                                src="/logo.svg"
                                                alt="logo"
                                                width={250}
                                                height={48}
                                                priority
                                            />
                                        </Link>
                                        <div className="hidden xl:block border-l-1 border-r-1 border-[#EA5600] p-2">
                                            <Image src="/frame.svg" alt="logo" width={500} height={100} priority />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        data-collapse-toggle="navbar-default"
                                        type="button"
                                        className="mr-4 flex items-center justify-center p-2 w-10 h-10 text-sm rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 group"
                                        aria-controls="navbar-default"
                                        aria-expanded="false"
                                    >
                                        <span className="sr-only">Close main menu</span>
                                        <svg
                                            className="w-7 h-7 text-white group-hover:text-gray-500 transition-colors"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </header>
                            <ul className="w-full flex flex-col bg-transparent flex-1">
                                {navItems.map((item, idx) => {
                                    const isActive = pathname === item.href
                                    const isFirst = idx === 0
                                    const isLast = idx === navItems.length - 1
                                    let borderClass = "border-r border-[#EA5600]"
                                    if (isActive) {
                                        if (isFirst) borderClass += " border-b"
                                        else if (isLast) borderClass += " border-t border-b"
                                        else borderClass += " border-t border-b"
                                    }
                                    return (
                                        <li key={item.href} className="flex items-center">
                                            {/* Left column for holepunch dot with orange border only when active */}
                                            <div
                                                className={`w-6 flex-shrink-0 flex items-center justify-center h-full ${borderClass}`}
                                            >
                                                {isActive && (
                                                    <span className="block w-2 h-2 rounded-full bg-[#EA5600]" />
                                                )}
                                            </div>
                                            <Link
                                                href={item.href}
                                                className={`w-full block text-left py-4 pl-4 font-bold text-4xl
                                                    ${
                                                        isActive
                                                            ? isFirst
                                                                ? "text-[#EA5600] border-b border-[#EA5600]"
                                                                : "text-[#EA5600] border-t border-b border-[#EA5600]"
                                                            : "text-white"
                                                    }
                                                    hover:text-[#EA5600]`}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    )
                                })}
                                {/* Dummy item to fill remaining space */}
                                <li className="flex-1 flex flex-row items-end">
                                    <div className="w-6 h-full border-r border-[#EA5600]" />
                                    <div className="flex flex-1 items-center justify-start gap-8 pb-8 pl-4">
                                        <a href="https://x.com/winprivacy" target="_blank" rel="noopener noreferrer">
                                            <Image
                                                src="/icons/x-social-media-white-icon.svg"
                                                alt="X"
                                                width={36}
                                                height={36}
                                            />
                                        </a>
                                        <a
                                            href="https://t.me/womeninweb3privacy"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Image
                                                src="/icons/telegram-white-icon.svg"
                                                alt="Telegram"
                                                width={36}
                                                height={36}
                                            />
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                ) : (
                    <div
                        className={
                            "hidden md:block md:static md:bg-transparent md:w-auto md:h-auto w-full md:px-6 md:block md:w-auto"
                        }
                        id="navbar-default"
                    >
                        <ul className="font-medium flex flex-col p-4 md:p-0 border-t md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 border-[#EA5600] md:pl-0">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={`${pathname === item.href ? "text-[#EA5600]" : "text-white"} hover:text-[#EA5600] font-bold`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </header>
    )
}
