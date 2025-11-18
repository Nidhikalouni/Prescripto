import React, { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets_frontend/assets.js";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const {token,setToken,userData} = useContext(AppContext)

  const handleLogout = ()=>{
      setToken(false)
      localStorage.removeItem('token')
  }


  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "auto";
  }, [showMenu]);

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-300 px-5 md:px-10">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        className="w-40 cursor-pointer"
        src={assets.logo}
        alt="Prescripto Logo"
      />

      {/* -------- Desktop Menu -------- */}
      <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `py-1 hover:text-primary ${isActive ? "border-b-2 border-primary text-primary" : ""
            }`
          }
        >
          HOME
        </NavLink>

        <NavLink
          to="/doctors"
          className={({ isActive }) =>
            `py-1 hover:text-primary ${isActive ? "border-b-2 border-primary text-primary" : ""
            }`
          }
        >
          ALL DOCTORS
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `py-1 hover:text-primary ${isActive ? "border-b-2 border-primary text-primary" : ""
            }`
          }
        >
          ABOUT
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `py-1 hover:text-primary ${isActive ? "border-b-2 border-primary text-primary" : ""
            }`
          }
        >
          CONTACT
        </NavLink>
      </ul>

      {/* -------- Right Section -------- */}
      <div className="flex items-center gap-4">
        {/* Profile Dropdown */}
        {
            token && userData ?
            <div className='flex items-center gap-2 cursor-pointer group relative'>
                <img className='w-8 rounded-full' src={userData.image} alt="" />
                <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                    <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                        <p onClick={()=>navigate('/my-profile')}  className='hover:text-black cursor-pointer'>My Profile</p>
                        <p onClick={()=>navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointment</p>
                        <p onClick={handleLogout} className='hover:text-black cursor-pointer'>Logout</p>
                    </div>
                </div>
            </div>
            :
            <button onClick={()=>navigate('/login')}
        className='bg-primary text-white px-8 py-3 rounded-full font-medium hidden md:block'>Create Account</button>
        }


        {/* Hamburger Menu Icon (Mobile Only) */}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 cursor-pointer md:hidden"
          src={assets.menu_icon}
          alt="Menu"
        />
      </div>

      {/* -------- Overlay (Dark Background) -------- */}
      {showMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setShowMenu(false)}
        ></div>
      )}

      {/* -------- Mobile Slide Menu -------- */}
      <div
        className={`fixed top-0 right-0 h-screen w-3/4 max-w-sm bg-white z-30 transform transition-transform duration-300 md:hidden
        ${showMenu ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Mobile Menu Header */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-gray-200">
          <img className="w-36" src={assets.logo} alt="logo" />
          <img
            className="w-7 cursor-pointer"
            src={assets.cross_icon}
            onClick={() => setShowMenu(false)}
            alt="close"
          />
        </div>

        {/* Mobile Nav Links */}
        <ul className="flex flex-col items-start gap-5 mt-5 px-6 text-lg font-medium text-gray-700">
          <NavLink onClick={() => setShowMenu(false)} to="/">
            <p className="py-2 px-2 rounded hover:text-primary">HOME</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/doctors">
            <p className="py-2 px-2 rounded hover:text-primary">ALL DOCTORS</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/about">
            <p className="py-2 px-2 rounded hover:text-primary">ABOUT</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/contact">
            <p className="py-2 px-2 rounded hover:text-primary">CONTACT</p>
          </NavLink>

          {!token && (
            <button
              onClick={() => {
                navigate("/login");
                setShowMenu(false);
              }}
              className="bg-primary text-white px-6 py-2 rounded-full font-medium mt-3"
            >
              Create Account
            </button>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;

