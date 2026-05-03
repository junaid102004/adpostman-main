import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, TransitionChild } from '@headlessui/react'
import HeroiconsOutlineX from "@/icons/HeroiconsOutlineX";
import { Dispatch, SetStateAction } from 'react';
import Link from 'next/link';

const Sidebar = ({ open, setOpen }: { open: boolean, setOpen: Dispatch<SetStateAction<boolean>> }) => {
    return (
        <Dialog open={open} onClose={setOpen} className="relative z-50">
            <DialogBackdrop transition className="fixed inset-0 bg-gray-800 bg-opacity-75 transition-opacity duration-500 ease-in-out data-[closed]:opacity-0" />
            <div className="fixed inset-0 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="pointer-events-none fixed inset-y-0 left-0 flex max-w-full">
                        <DialogPanel
                            transition
                            className="pointer-events-auto relative w-screen max-w-[250px] transform transition duration-500 ease-in-out data-[closed]:-translate-x-full sm:duration-700"
                        >
                            <TransitionChild>
                                <div className="absolute right-0 top-0 flex pr-2 pt-4 duration-500 ease-in-out data-[closed]:opacity-0 sm:-ml-10 sm:pr-4">
                                    <button
                                        type="button"
                                        onClick={() => setOpen(false)}
                                        className="relative rounded-md text-theme hover:text-theme focus:outline-none focus:ring-2 focus:ring-white"
                                    >
                                        <span className="absolute -inset-2.5" />
                                        <span className="sr-only">Close panel</span>
                                        <HeroiconsOutlineX aria-hidden="true" className="h-6 w-6" />
                                    </button>
                                </div>
                            </TransitionChild>
                            <div className="flex h-full flex-col overflow-y-auto bg-white py-6 shadow-xl">
                                <div className="px-3">
                                    <DialogTitle className="text-base font-semibold leading-6 text-gray-900">Main Menu</DialogTitle>
                                </div>
                                <div className="relative mt-6 flex-1">
                                    <ul className="list text-xl">
                                        <Link href={`/`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>Home</li>
                                        </Link>
                                        <Link href={`/contact-us`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>
                                                Contact Us
                                            </li>
                                        </Link>
                                        <Link href={`/faqs`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>
                                                Faq's
                                            </li>
                                        </Link>
                                        <Link href={`/`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>
                                                Privacy Policy
                                            </li>
                                        </Link>
                                        <Link href={`/register`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>
                                                Register
                                            </li>
                                        </Link>
                                        <Link href={`/login`} onClick={() => setOpen(false)} >
                                            <li className='px-4 pt-4 pb-2 duration-300 border-b-2 text-theme hover:text-theme-light-blue hover:bg-theme'>
                                                Login
                                            </li>
                                        </Link>
                                    </ul>
                                </div>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </div>
        </Dialog>
    )
}

export default Sidebar