import React, { useState } from 'react';
import { logo, navbarimg1 } from '../../assets/images';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0b0c10] text-white w-full relative z-50 font-montserrat">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-32">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <img src={logo} alt="OM Electronic Corporation Logo" className="h-20 w-auto" />
            <img src={navbarimg1} alt="50 Years Badge" className="h-20 w-auto hidden sm:block" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 text-[13px] font-semibold tracking-wider whitespace-nowrap">
            <a href="/" className="hover:text-yellow-500 transition-colors">HOME</a>
            <a href="/about" className="hover:text-yellow-500 transition-colors">ABOUT US</a>
            <a href="/brands" className="hover:text-yellow-500 transition-colors">BRANDS</a>
            <div className="relative group flex items-center h-full">
              <a href="/services" className="hover:text-yellow-500 transition-colors flex items-center py-6">
                SERVICES
                <svg className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </a>
              
              <div className="absolute left-0 top-[100%] w-80 bg-white text-black shadow-xl rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-200 py-2">
                <a href="/services" className="block px-5 py-2.5 text-[14px] font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors">All Services</a>
                <a href="/services/industrial-automation" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Industrial Automation</a>
                <a href="/services/control-panel" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Control Panel Design & Assembly</a>
                <a href="/services/cable-management" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Cable Management & Accessories</a>
                <a href="/services/sensors-field-devices" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Sensors & Field Devices Integration</a>
                <a href="/services/power-supply" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Power Supply & Energy Management</a>
                <a href="/services/enclosure-cabinet" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Enclosure & Cabinet Solutions</a>
                <a href="/services/electrical-components" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">Electrical Components Supply</a>
                <a href="/services/oem-custom" className="block px-5 py-2.5 text-[14px] font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">OEM & Custom Engineering Solutions</a>
              </div>
            </div>
            <a href="/blog" className="hover:text-yellow-500 transition-colors">BLOG</a>
            <a href="/news" className="hover:text-yellow-500 transition-colors">NEWS</a>
            <a href="#" className="hover:text-yellow-500 transition-colors">CONTACT US</a>
            
            <a href="#" className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded-full hover:bg-yellow-500 hover:text-black transition-colors">
              ENQUIRE NOW
            </a>
          </div>

          {/* Right Section: Search & Cart */}
          <div className="hidden lg:flex items-center space-x-5">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center transition-colors text-sm font-medium">
              Search
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
            <div className="relative cursor-pointer hover:text-yellow-500 transition-colors">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <div className="relative cursor-pointer mr-6 hover:text-yellow-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-yellow-500 focus:outline-none transition-colors">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#12141a] border-t border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="/" className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors">HOME</a>
            <a href="/about" className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors">ABOUT US</a>
            <div className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors flex justify-between items-center cursor-pointer">
              PRODUCTS
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
            <div className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors flex justify-between items-center cursor-pointer">
              LINE CARD
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
            <a href="#" className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors">TECH INSIGHTS</a>
            <a href="#" className="block px-3 py-2 text-sm font-semibold tracking-wider text-white hover:text-yellow-500 transition-colors">CONTACT US</a>
            <a href="#" className="block px-3 py-2 mt-4 text-sm font-semibold tracking-wider text-yellow-500">ENQUIRE NOW</a>
            <div className="px-3 py-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded flex items-center justify-center transition-colors font-medium">
                Search
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;