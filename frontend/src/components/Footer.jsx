import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const Footer = () => {
  return (
    <footer className="md:mx-10 text-gray-800">
      {/* Main Footer Section */}
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* Left Side */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="Prescripto Logo" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Prescripto is your trusted healthcare companion. Book appointments,
            consult top doctors, and manage your health — all in one place.
          </p>
        </div>

        {/* Center Section */}
        <div>
          <p className="text-xl font-semibold mb-5 text-gray-900">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Home</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">About Us</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Privacy Policy</li>
          </ul>
        </div>

        {/* Right Side */}
        <div>
          <p className="text-xl font-semibold mb-5 text-gray-900">Get in Touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-blue-600 transition-colors cursor-pointer">+250-784-652-570</li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer">
              prescripto@gmail.com
            </li>
          </ul>
          <div className="flex gap-4 mt-4">
            <img
              src={assets.facebook_icon}
              alt="Facebook"
              className="w-5 h-5 cursor-pointer hover:opacity-75 transition"
            />
            <img
              src={assets.instagram_icon}
              alt="Instagram"
              className="w-5 h-5 cursor-pointer hover:opacity-75 transition"
            />
            <img
              src={assets.twitter_icon}
              alt="Twitter"
              className="w-5 h-5 cursor-pointer hover:opacity-75 transition"
            />
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-200">
        <p className="py-5 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} <span className="font-semibold text-gray-700">Prescripto</span> — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
