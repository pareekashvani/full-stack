import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube, FaPaperPlane } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#141414] pt-[80px] pb-8 px-10 w-full max-sm:px-5 max-sm:pt-10">
            <div className="max-w-[1400px] mx-auto flex flex-col gap-[60px]">

                {/* Top Section: Logo/Form & Links */}
                <div className="flex justify-between gap-20 max-lg:flex-col max-lg:gap-10">

                    {/* Brand & Newsletter */}
                    <div className="flex flex-col gap-6 w-[30%] max-lg:w-full">
                        <a href="/" className="flex items-center gap-2.5 font-semibold text-xl text-text-primary">
                            {/* Reusing SVG from Header */}
                            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="#9572FC" fillOpacity="0.5" />
                                <path d="M16 30L30 23L16 16L2 23L16 30Z" fill="#9572FC" />
                                <path d="M2 9V23L16 16V2L2 9Z" fill="#7B5CB8" />
                            </svg>
                            <span>Estatein</span>
                        </a>

                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666] text-xl">
                                <HiOutlineMail />
                            </div>
                            <input
                                type="email"
                                placeholder="Enter Your Email"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-[10px] py-3.5 pl-12 pr-12 text-sm text-text-primary outline-none focus:border-accent-purple/50 transition-colors placeholder:text-[#666]"
                            />
                            <button
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-primary hover:text-accent-purple transition-colors p-1"
                                aria-label="Subscribe"
                            >
                                <FaPaperPlane className="rotate-0" />
                            </button>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="grid grid-cols-5 gap-10 flex-1 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-10">

                        {/* Column 1 */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-text-secondary font-medium text-base m-0">Home</h4>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Hero Section</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Features</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Properties</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Testimonials</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">FAQ's</a>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-text-secondary font-medium text-base m-0">About Us</h4>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Our Story</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Our Works</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">How It Works</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Our Team</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Our Clients</a>
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-text-secondary font-medium text-base m-0">Properties</h4>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Portfolio</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Categories</a>
                            </div>
                        </div>

                        {/* Column 4 */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-text-secondary font-medium text-base m-0">Services</h4>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Valuation Mastery</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Strategic Marketing</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Negotiation Wizardry</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Closing Success</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Property Management</a>
                            </div>
                        </div>

                        {/* Column 5 */}
                        <div className="flex flex-col gap-5">
                            <h4 className="text-text-secondary font-medium text-base m-0">Contact Us</h4>
                            <div className="flex flex-col gap-3">
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Contact Form</a>
                                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Our Offices</a>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex justify-between items-center py-5 gap-5 border-t border-white/5 bg-[#1A1A1A] px-5 rounded-lg max-md:flex-col-reverse max-md:bg-transparent max-md:p-0 max-md:border-none">
                    <div className="flex gap-8 items-center max-md:flex-col max-md:gap-4">
                        <span className="text-text-primary text-sm">@2023 Estatein. All Rights Reserved.</span>
                        <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Terms & Conditions</a>
                    </div>

                    <div className="flex gap-2">
                        <a href="#" className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center text-text-primary hover:bg-accent-purple hover:text-white transition-all border border-white/5 max-md:bg-[#1A1A1A]">
                            <FaFacebookF />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center text-text-primary hover:bg-accent-purple hover:text-white transition-all border border-white/5 max-md:bg-[#1A1A1A]">
                            <FaLinkedinIn />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center text-text-primary hover:bg-accent-purple hover:text-white transition-all border border-white/5 max-md:bg-[#1A1A1A]">
                            <FaTwitter />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center text-text-primary hover:bg-accent-purple hover:text-white transition-all border border-white/5 max-md:bg-[#1A1A1A]">
                            <FaYoutube />
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
