"use client";

import Link from "next/link";
import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const scrollToReport = () => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById("report")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full px-4 py-4 bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 bg-green-900 text-white px-4 py-2 rounded-2xl font-bold text-xl"
          >
            <i className="bi bi-leaf"></i>
            EnviroReport
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-slate-700">
           <li>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault(); 
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="hover:text-green-700 cursor-pointer"
            >
              Home
            </a>
          </li>

            <li>
              <button
                onClick={scrollToReport}
                className="hover:text-green-700"
              >
                Report
              </button>
            </li>
            <li>
              <Link href="#process" className="hover:text-green-700">Types</Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-green-700">Register</Link>
            </li>
            <li>
               <Link href="/login" className="bg-green-900 text-white px-6 py-2 rounded-lg hover:bg-green-800">Login</Link>
            </li>
          </ul>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-3xl"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/40 z-50">
          <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg p-5">

            {/* Close */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 text-2xl"
            >
              <i className="bi bi-x"></i>
            </button>

            {/* Menu */}
            <ul className="mt-10 flex flex-col gap-5 text-lg text-slate-700">
              <li>
                <Link href="/"  onClick={(e) => {
                e.preventDefault(); 
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }} >
                  Home
                </Link>
              </li>
              <li>
                <button onClick={scrollToReport}>
                  Report
                </button>
              </li>
              <li>
                <Link href="#process" onClick={() => setIsMobileMenuOpen(false)}>
                  Types
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  Register
                </Link>
              </li>
             <li className="w-full">
              <Link
                href="/login"
                className="block mt-4 bg-green-900 text-white py-2 rounded-lg w-full text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
            </li>
            </ul>

          </div>
        </div>
      )}



    {/* Banner */}
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="flex flex-col lg:flex-row items-center gap-8">

      {/* Left Text */}
      <div className="flex-1">
        <p className="text-3xl font-bold sm:text-4xl lg:text-5xl font-bold leading-snug">
          Protect Our <span className="text-green-800">Environment</span> <br className="hidden lg:block" />
          Report Environmental Threats
        </p>
        <p className="mb-3">Your voice matters in protecting our natural resources. Report illegal logging, pollution, waste mismanagement, and wildlife threats directly to authorities for faster response and proper documentation.</p>
        <button className="bg-green-700 text-white px-[20px] py-[10px] rounded-[10px] hover:bg-green-900 cursor-pointer">Report Now <i className="bi bi-arrow-right"></i></button>
      </div>

      {/* Right Image */}
      <div className="flex-1">
        <img
          src="/images/image1.jpg"
          alt="Environment"
          className="w-full h-auto rounded-lg object-cover"
        />
      </div>

    </div>
  </section>

  {/*report*/}
   <section className="bg-gray-100" id="report">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-[50px]">
      <h1 className="text-[2rem] font-bold text-center">The Power of Your Report</h1>
      <p className="text-center">Every environmental issue you report makes a difference. Here's how your contribution <br></br> helps protect our environment and ensures proper action from authorities.</p>
     </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Card */}
      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white 
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Proper Documentation</p>
        <p>Every report is officially documented and tracked in our system, ensuring accountability and transparency throughout the investigation process.</p>
      </div>

      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white  
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Faster Response</p>
        <p>Direct reporting to authorities eliminates delays. Our response team is notified immediately and can take swift action on urgent environmental threats.</p>
      </div>

      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white 
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Community Protection</p>
        <p>Your reports help protect natural resources, wildlife habitats, and public health for current and future generations.</p>
      </div>

      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white 
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Real-Time Tracking</p>
        <p>Monitor the status of your report from submission to resolution with real-time updates.</p>
      </div>

      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white 
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Legal Action Support</p>
        <p>Reports provide crucial evidence for legal proceedings against environmental violations.</p>
      </div>

      <div className="p-5 border-2 border-transparent hover:border-green-600 bg-white 
      shadow-sm hover:shadow-xl rounded-lg transition-all duration-300">
        <p className="text-xl font-bold mb-2">Environmental Impact</p>
        <p>Contribute to data-driven environmental policies and conservation efforts.</p>
      </div>
    </div>
     </div>
  </section>


{/* Process Section */}
<section className="bg-white" id="process">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

    {/* Title */}
    <div className="mb-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold">
        Making a Real Difference
      </h1>
    </div>

    {/* Block 1 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
      <img
        src="/images/image2.jpg"
        className="w-full h-[260px] md:h-[320px] object-cover rounded-lg shadow-md"
        alt="Illegal Logging"
      />
      <div>
        <h3 className="text-2xl font-bold mb-3">
          Illegal Logging Stopped
        </h3>
        <p className="text-gray-600 leading-relaxed">
          47 cases of illegal logging activities halted, protecting over
          <span className="font-semibold text-green-700"> 2,300 hectares </span>
          of forest.
        </p>
      </div>
    </div>

    {/* Block 2 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
      <img
        src="/images/image3.jpg"
        className="w-full h-[260px] md:h-[320px] object-cover rounded-lg shadow-md"
        alt="Water Protection"
      />
      <div>
        <h3 className="text-2xl font-bold mb-3">
          Water Sources Protected
        </h3>
        <p className="text-gray-600 leading-relaxed">
          89 pollution incidents addressed, ensuring clean water for
          <span className="font-semibold text-green-700"> 45,000 </span>
          community members.
        </p>
      </div>
    </div>

    {/* Block 3 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <img
        src="/images/image4.jpg"
        className="w-full h-[260px] md:h-[320px] object-cover rounded-lg shadow-md"
        alt="Wildlife Protection"
      />
      <div>
        <h3 className="text-2xl font-bold mb-3">
          Wildlife Habitats Saved
        </h3>
        <p className="text-gray-600 leading-relaxed">
          34 wildlife threat cases resolved, protecting endangered species and
          their natural habitats.
        </p>
      </div>
    </div>

  </div>
</section>


{/* Footer */}
<footer className="bg-slate-900 text-slate-300">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

    {/* Top Section */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Brand */}
      <div>
        <div className="flex items-center gap-3 mb-4 text-white text-xl font-bold">
          <i className="bi bi-leaf text-green-500 text-2xl"></i>
          EnviroReport
        </div>
        <p className="text-sm leading-relaxed">
          A community-driven platform dedicated to reporting and resolving
          environmental threats to protect our planet for future generations.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="/" className="hover:text-green-400">Home</a></li>
          <li><a href="/about" className="hover:text-green-400">About</a></li>
          <li><a href="/news" className="hover:text-green-400">News</a></li>
          <li><a href="/contact" className="hover:text-green-400">Contact</a></li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-white font-semibold mb-4">What We Do</h4>
        <ul className="space-y-2 text-sm">
          <li>Environmental Reporting</li>
          <li>Incident Tracking</li>
          <li>Community Protection</li>
          <li>Data & Analytics</li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2">
            <i className="bi bi-geo-alt"></i> Philippines
          </li>
          <li className="flex items-center gap-2">
            <i className="bi bi-envelope"></i> info@enviroreport.com
          </li>
          <li className="flex items-center gap-2">
            <i className="bi bi-telephone"></i> +63 900 000 0000
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 text-xl">
          <a href="#" className="hover:text-green-400"><i className="bi bi-facebook"></i></a>
          <a href="#" className="hover:text-green-400"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="hover:text-green-400"><i className="bi bi-instagram"></i></a>
        </div>
      </div>

    </div>

    {/* Divider */}
    <div className="border-t border-slate-700 mt-12 pt-6 text-center text-sm">
      © {new Date().getFullYear()} EnviroReport. All rights reserved.
    </div>

  </div>
</footer>



    </>
  );
}