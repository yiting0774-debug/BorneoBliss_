import React from 'react';
import Logo from "../assets/Logo.png";
import Personal from "../assets/personal.png";
import Business from "../assets/business.png";
import { IoClose } from "react-icons/io5";

export default function Register() {
    return (
        <div className="flex min-h-screen">
            <div className="flex-1 bg-gray-500 flex">
                <div className="text-white text-2xl font-bold flex gap-3">
                    <img src={Logo} alt="borneobliss" className="w-[50px] h-[50px] mr-10" />
                        Borneo Bliss
                </div>
            </div>

            <div className="flex-1 bg-[#fffff7] flex items-center justify-center">
                <div className="p-10 rounded-md shadow-md w-full max-w-xl text-center">
                    <IoClose size={28} className="" />
                    <h3 className="text-2xl font-semibold mb-4">Register</h3>
                    <p className="text-gray-600 mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>

                    <div className="text-center mb-4">
                        Already registered? <a href="/login" className="text-blue-600 font-semibold hover:underline">LOGIN</a>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center w-full my-6">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="mx-4 text-gray-500 font-sm">OR</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    <div className="flex flex-wrap gap-4 justify-center">
                        <div className="flex-1 min-w-[45%] border border-gray-300 rounded-md text-center p-4">
                            <img src={Personal} alt=" " className="mx-auto mb-2 w-full" />
                            <a href="/register_personal">
                                <button className="px-4 py-2 font-semibold">
                                    Personal Account Registration
                                </button>
                            </a>
                        </div>
                        <div className="flex-1 min-w-[45%] border border-gray-300 rounded-md text-center p-4">
                            <img src={Business} alt="business" className="mx-auto mb-2 w-full" />
                            <a href="/register_business">
                                <button className="px-4 py-2 font-semibold">
                                    Business Account Registration
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}