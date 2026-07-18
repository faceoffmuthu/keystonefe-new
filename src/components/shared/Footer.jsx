import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#fafafa] pt-16 pb-6 font-montserrat text-[#333] border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1: Products */}
          <div>
            <h3 className="text-lg font-extrabold mb-6 text-black">Products</h3>
            
            <div className="mb-6">
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                Active Components/<br/>Integrated Circuits (ICs)
              </h4>
              <ul className="space-y-2 text-[14px] font-medium text-gray-700">
                <li><a href="#" className="hover:text-[#dcb556]">Embedded</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Clock/Timing</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Data Acquisition</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Memory</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Logic</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Linear</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Interface</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Power Management IC</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Transistors</a></li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                Connectors
              </h4>
            </div>

            <div>
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                Electro<br/>Mechanical
              </h4>
              <ul className="space-y-2 text-[14px] font-medium text-gray-700">
                <li><a href="#" className="hover:text-[#dcb556]">Relays</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Switches</a></li>
              </ul>
            </div>
          </div>

          {/* Column 2: Products Continued */}
          <div className="pt-0 lg:pt-12">
            <div className="mb-6">
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                Passive<br/>Components
              </h4>
              <ul className="space-y-2 text-[14px] font-medium text-gray-700">
                <li><a href="#" className="hover:text-[#dcb556]">Capacitors</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Resistors</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Inductors, Chokes</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Diodes</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Crystal, Oscillators, Resonators</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Potentiometers</a></li>
                <li><a href="#" className="hover:text-[#dcb556]">Fuse</a></li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                LED/Optoelectronics
              </h4>
            </div>

            <div className="mb-6">
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                Sensors
              </h4>
            </div>

            <div>
              <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
                RF/Wireless
              </h4>
            </div>
          </div>

          {/* Column 3: Line Card */}
          <div>
            <h3 className="text-lg font-extrabold mb-6 text-black">Line Card</h3>
            
            <h4 className="text-[15px] font-bold mb-3 border-b border-gray-200 pb-2">
              Featured Brands
            </h4>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14px] font-medium text-gray-700 mb-6">
              <div className="space-y-2 flex flex-col">
                <a href="#" className="hover:text-[#dcb556]">Amphenol Industrial</a>
                <a href="#" className="hover:text-[#dcb556]">AMD/Xilinx</a>
                <a href="#" className="hover:text-[#dcb556]">Analog Device Inc. / Maxim<br/>Integrated</a>
                <a href="#" className="hover:text-[#dcb556]">Bourns</a>
                <a href="#" className="hover:text-[#dcb556]">Degson</a>
                <a href="#" className="hover:text-[#dcb556]">Diodes Incorporated</a>
                <a href="#" className="hover:text-[#dcb556]">Epcos / TDK Electronics</a>
                <a href="#" className="hover:text-[#dcb556]">HTC Korea (Taejin Technology<br/>Co., Ltd.)</a>
                <a href="#" className="hover:text-[#dcb556]">Infineon Technologies</a>
                <a href="#" className="hover:text-[#dcb556]">Microchip Technology</a>
                <a href="#" className="hover:text-[#dcb556]">Molex</a>
                <a href="#" className="hover:text-[#dcb556]">Murata</a>
                <a href="#" className="hover:text-[#dcb556]">Ningbo Xinlaiya Xinya</a>
              </div>
              <div className="space-y-2 flex flex-col">
                <a href="#" className="hover:text-[#dcb556]">NXP / Nexperia USA Inc.</a>
                <a href="#" className="hover:text-[#dcb556]">Onsemi</a>
                <a href="#" className="hover:text-[#dcb556]">Omron</a>
                <a href="#" className="hover:text-[#dcb556]">Phoenix Contact</a>
                <a href="#" className="hover:text-[#dcb556]">Raltron - Rami Technology<br/>Company USA</a>
                <a href="#" className="hover:text-[#dcb556]">Samsung</a>
                <a href="#" className="hover:text-[#dcb556]">STMicroelectronics</a>
                <a href="#" className="hover:text-[#dcb556]">Texas Instruments</a>
                <a href="#" className="hover:text-[#dcb556]">Wago</a>
                <a href="#" className="hover:text-[#dcb556]">Walsin</a>
                <a href="#" className="hover:text-[#dcb556]">XP Power</a>
                <a href="#" className="hover:text-[#dcb556]">Yageo /Kemet</a>
              </div>
            </div>

            <h4 className="text-[15px] font-bold border-b border-gray-200 pb-2 mb-2">
              All Brands
            </h4>
          </div>

          {/* Column 4: Other Links & Contact */}
          <div>
            <div className="space-y-4 mb-8">
              <h4 className="text-[15px] font-bold border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-[#dcb556]">About Us</a>
              </h4>
              <h4 className="text-[15px] font-bold border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-[#dcb556]">Tech Insights</a>
              </h4>
              <h4 className="text-[15px] font-bold border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-[#dcb556]">Contact Us</a>
              </h4>
            </div>

            <h4 className="text-[15px] font-extrabold text-black mb-3">Get In Touch</h4>
            <div className="text-[14px] font-medium text-gray-700 space-y-2 mb-4 leading-relaxed">
              <p>OM Electronic Corporation</p>
              <p>Unit No. 308, Nirmal Corporate Centre,<br/>LBS Road, Mulund-West,<br/>Mumbai - 400080,<br/>Maharashtra, India.</p>
              <p><strong className="text-black">Email</strong> : sales@omelectronic.in</p>
              <p><strong className="text-black">Phone</strong> : +91-22-35022425, +91-8657229999</p>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-3 mb-6">
              <a href="#" className="w-6 h-6 rounded-full bg-[#0077b5] text-white flex items-center justify-center text-xs hover:opacity-80 transition-opacity">
                in
              </a>
              <a href="#" className="w-6 h-6 rounded-full bg-[#3b5998] text-white flex items-center justify-center text-xs hover:opacity-80 transition-opacity">
                f
              </a>
              <a href="#" className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 text-white flex items-center justify-center text-xs hover:opacity-80 transition-opacity">
                ig
              </a>
            </div>

            {/* Certifications (Placeholders with styling matching the image) */}
            <h4 className="text-[15px] font-extrabold text-black mb-3">Certifications</h4>
            <div className="flex items-center space-x-4">
              {/* D&B style placeholder */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full border-[3px] border-[#00529b] flex items-center justify-center">
                  <span className="text-[#00529b] text-xl font-bold font-serif">&</span>
                </div>
                <div className="bg-[#00529b] text-white text-[8px] px-2 py-0.5 mt-1 rounded-sm w-full text-center">
                  REGISTERED™
                </div>
              </div>
              
              {/* ISO style placeholder */}
              <div className="flex flex-col items-center justify-center text-[#00529b]">
                <div className="flex items-center space-x-1">
                   <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center">
                     <div className="w-3 h-px bg-current"></div>
                   </div>
                   <span className="text-2xl font-black italic tracking-tighter">ISO</span>
                </div>
                <span className="text-[10px] font-bold mt-0.5">9001:2015</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full border-t border-gray-200 mt-12 pt-6 px-6 pb-6 text-center text-[14px] font-medium text-gray-600">
        <p>© Copyright 2026 OM Electronic Corporation. | <a href="#" className="underline hover:text-black">Web Design</a> by Image Online Pvt. Ltd. | <a href="#" className="underline hover:text-black">Site Map</a></p>
      </div>
    </footer>
  );
};

export default Footer;
