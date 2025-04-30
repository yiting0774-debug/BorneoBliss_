import React from 'react';
import { useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png";
import Personal from "../assets/personal.png";
import Business from "../assets/business.png";
import { IoClose } from "react-icons/io5";

export default function Register() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen">
            {/* Left Side */}
            <div className="w-1/2 bg-[#f5f6f8] flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-4">
                        <img src={Logo} alt="borneobliss" className="w-[70px] h-[70px]" />
                        <span className="text-[#141414] text-2xl font-bold">Borneo Bliss</span>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="w-1/2 bg-[#FFFFF7] flex justify-center relative">
                {/* Close button to navigate back prev page */}
                <div className="absolute top-6 right-6 cursor-pointer" onClick={() => navigate(-1)}>
                    <IoClose size={28} />
                </div>

                <div className="py-20 w-full max-w-md">
                    <h3 className="text-4xl font-bold mb-4">Register</h3>
                    <p className="text-gray-600 text-sm mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>

                    <div className="text-sm mb-6 text-center">
                        Already registered?{" "}
                        <a href="/login" className="text-blue-600 font-semibold hover:underline">
                            LOGIN
                        </a>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-grow border-t border-gray-300" />
                        <span className="mx-4 text-gray-400 text-sm">OR</span>
                        <div className="flex-grow border-t border-gray-300" />
                    </div>

                    {/* Cards */}
                    <div className="flex gap-4 justify-center">
                        <a href="/personal/registration" className="border border-gray-300 rounded-md hover:shadow-md transition bg-white p-4 w-60 h-80">
                            <div className="text-center">
                                <img src={Personal} alt="personal" className="mx-auto mb-2 h-[100px] object-contain" />
                                <p className="font-semibold text-sm pt-30">Personal Account Registration</p>
                            </div>
                        </a>

                        <a href="/business/registration" className="border border-gray-300 rounded-md hover:shadow-md transition bg-white p-4 w-60 h-80">
                            <div className="text-center">
                                <img src={Business} alt="business" className="mx-auto mb-2 h-[100px] object-contain" />
                                <p className="font-semibold text-sm pt-30">Business Account Registration</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}