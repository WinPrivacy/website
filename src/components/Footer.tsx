import Link from "next/link"
import Image from "next/image"

export default function Footer() {
    return (
        <footer className="mt-20 mb-8 items-center justify-center space-x-5 text-[#B5B5B5] px-5">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16 mx-auto w-fit md:w-full">
                <div className="flex items-start">
                    <Image src="/icon.svg" alt="icon" width={71} height={38} />
                </div>
                <div className="flex flex-col space-y-3">
                    <div>About</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Our Story
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Manifesto
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Team & Contributors
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Grassroots
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Community</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Monthly Call
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Sisterhood Initiative
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Global Meetup Fund
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Help Line (Beta)
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Events
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Resources</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Research Hub
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Blog
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Educational Materials
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Privacy Tools
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <div>Get Involved</div>
                    <div className="flex flex-col space-y-3">
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Become a Contributor
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Become a Sponsor
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Join the Database
                        </Link>
                        <Link href="/" className="font-medium hover:text-[#EA5600] w-max">
                            Contribute Your Skills
                        </Link>
                    </div>
                    <div className="flex space-x-2 mt-2">
                        <Link href="/" className="hover:text-white">
                            <Image src="/icons/email.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link href="/" className="hover:text-white">
                            <Image src="/icons/x.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link href="/" className="hover:text-white">
                            <Image src="/icons/linkedin.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link href="/" className="hover:text-white">
                            <Image src="/icons/youtube.svg" alt="logo" width={30} height={30} />
                        </Link>
                        <Link href="/" className="hover:text-white">
                            <Image src="/icons/telegram.svg" alt="logo" width={30} height={30} />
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
