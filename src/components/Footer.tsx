import Link from "next/link"
import Image from "next/image"

export default function Footer() {
    return (
        <footer className="mt-30 mb-8 items-center justify-center space-x-5 text-[#B5B5B5] px-5">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16 mx-auto w-fit md:w-full">
                <div className="flex items-start">
                    <Link href="/">
                        <Image src="/icon.svg" alt="icon" width={71} height={38} />
                    </Link>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>About</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/about#our-history" className="font-medium hover:text-[#EA5600] w-max">
                            Our History
                        </Link>
                        <Link href="/about#manifesto" className="font-medium hover:text-[#EA5600] w-max">
                            Manifesto
                        </Link>
                        <Link href="/about#team-contributors" className="font-medium hover:text-[#EA5600] w-max">
                            Team & Contributors
                        </Link>
                        <Link href="/about#grassroots" className="font-medium hover:text-[#EA5600] w-max">
                            Grassroots
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Community</div>
                    <div className="flex flex-col space-y-3">
                        <Link
                            href="https://lu.ma/user/winprivacy"
                            className="font-medium hover:text-[#EA5600] w-max"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Monthly Call
                        </Link>
                        <Link
                            href="https://tally.so/r/wLNX8J"
                            className="font-medium hover:text-[#EA5600] w-max"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Sisterhood Initiative
                        </Link>
                        <Link href="/events" className="font-medium hover:text-[#EA5600] w-max">
                            Events
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Resources</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/resources#research-hub" className="font-medium hover:text-[#EA5600] w-max">
                            Research Hub
                        </Link>
                        <Link href="/resources#blog" className="font-medium hover:text-[#EA5600] w-max">
                            Blog
                        </Link>
                        <Link
                            href="/resources#privacy-tools-education"
                            className="font-medium hover:text-[#EA5600] w-max"
                        >
                            Privacy Tools + Education
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Get Involved</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/getInvolved" className="font-medium hover:text-[#EA5600] w-max">
                            Become a Contributor
                        </Link>
                        <Link
                            href="https://tally.so/r/w5g1ev"
                            className="font-medium hover:text-[#EA5600] w-max"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Become a Sponsor
                        </Link>
                        <Link
                            href="https://tally.so/r/3xv8py"
                            className="font-medium hover:text-[#EA5600] w-max"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Join the Database
                        </Link>
                    </div>
                    <div className="flex space-x-2 mt-2">
                        <Link href="mailto:womeninweb3privacy@proton.me" className="hover:text-white">
                            <Image src="/icons/email.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link
                            href="https://x.com/winprivacy"
                            className="hover:text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image src="/icons/x.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link
                            href="https://www.linkedin.com/company/women-in-web3privacy/"
                            className="hover:text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image src="/icons/linkedin.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link
                            href="https://www.youtube.com/@Womeninweb3Privacy"
                            className="hover:text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image src="/icons/youtube.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link
                            href="https://t.me/womeninweb3privacy"
                            className="hover:text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image src="/icons/telegram.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link
                            href="https://github.com/WinPrivacy"
                            className="hover:text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image src="/icons/github.svg" alt="logo" width={30} height={30} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="border-t border-[#3D3D3D] my-4" />
            <div className="flex flex-wrap space-x-2 items-center mt-6">
                <a className="font-medium text-[#B5B5B5]">Privacy Policy</a>
                <div className="h-5 border-l border-[#B5B5B5]" />
                <div className="font-medium text-[#B5B5B5]">
                    Copyright © {new Date().getFullYear()} Womxn in Web3 Privacy
                </div>
            </div>
        </footer>
    )
}
