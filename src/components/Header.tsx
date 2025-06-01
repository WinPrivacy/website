import Link from "next/link"
import Image from "next/image"

export default function Header() {
    return (
        <header className="flex flex-wrap justify-between mb-5 mt-3">
            <div className="flex items-center border-1 rounded border-[#EA5600] w-full space-x-2">
                <Link href="/" className="p-2 ml-2">
                    <Image src="/logo.svg" alt="logo" width={260} height={38} priority />
                </Link>
                <div className="border-l-1 border-r-1 border-[#EA5600] p-2">
                    <Image src="/frame.svg" alt="logo" width={1000} height={100} priority />
                </div>
                <div className="flex w-full flex-col justify-center items-center">
                    <div className="flex space-x-5 w-full justify-end items-center mr-10">
                        <Link href="/">About us</Link>
                        <Link href="/">Community</Link>
                        <Link href="/">Resources</Link>
                        <Link href="/">Get involved</Link>
                        <Link href="/">Events</Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
