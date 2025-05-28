import Link from "next/link"
import Image from "next/image"

export default function Header() {
    return (
        <header className="flex flex-wrap justify-between p-5 mb-5">
            <div className="flex items-center border-1 border-[#EA5600] w-full space-x-2">
                <Link href="/">
                    <Image src="/logo.svg" alt="logo" width={180} height={38} priority />
                </Link>
                <Image src="/frame.svg" alt="logo" width={650} height={100} priority />
                <div className="flex w-full flex-col justify-center items-center">
                    <div className="flex space-x-2 w-full justify-center items-center">
                        <Link href="/">About us</Link>
                        <div className="h-5 border-l border-[#EA5600]" />
                        <Link href="/">Community</Link>
                        <div className="h-5 border-l border-[#EA5600]" />
                        <Link href="/">Resources</Link>
                        <div className="h-5 border-l border-[#EA5600]" />
                        <Link href="/">Get involved</Link>
                        <div className="h-5 border-l border-[#EA5600]" />
                        <Link href="/">Events</Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
