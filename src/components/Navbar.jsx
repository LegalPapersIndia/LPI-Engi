// components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin,
  Facebook, 
  Linkedin, 
  Twitter, 
  Instagram,
  Menu,
  X
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Detects current route

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Clients', path: '/clients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* === PREMIUM TOP BAR === */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap justify-between items-center text-sm">
          <div className="flex flex-wrap items-center gap-6">
            <a href="tel:+917505266931" className="flex items-center gap-2 hover:text-cyan-300 transition">
              <Phone size={16} /> <span className="font-semibold">+91 75052 66931</span>
            </a>
            <a href="mailto:info@lpiengineering.com" className="hidden sm:flex items-center gap-2 hover:text-cyan-300 transition">
              <Mail size={16} /> <span className="font-semibold">info@lpiengineering.com</span>
            </a>
            <div className="hidden md:flex items-center gap-2 text-gray-300">
              <MapPin size={15} /> Noida , Uttar Pradesh, India
            </div>
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden md:block text-gray-400 text-xs">Connect With Us</span>
            <div className="flex gap-4">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.5, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-300 hover:text-cyan-400 transition"
                >
                  <Icon size={19} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* === MAIN NAVBAR === */}
      <nav className="fixed top-12 left-0 right-0 z-40 bg-white/95 backdrop-blur-2xl shadow-2xl border-b border-gray-100 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/" 
            className="relative text-5xl font-black tracking-tighter"
          >
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600 bg-clip-text text-transparent">
              LPI
            </span>
            <span className="absolute -top-1 -right-6 text-cyan-600 text-xl font-bold">ENG.</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`relative px-6 py-3 text-lg font-semibold transition-all group ${
                    location.pathname === item.path 
                      ? 'text-blue-600' 
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.name}
                  
                  {/* Active Indicator Pill */}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover Underline */}
                  <span className="absolute inset-x-4 bottom-2 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 hover:from-blue-50 hover:to-cyan-50 transition-all"
          >
            <AnimatePresence mode="wait">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* === MOBILE MENU === */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="fixed top-12 right-0 h-[calc(100vh-3rem)] w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
            >
              
              <div className="px-10 pt-20 pb-20 space-y-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block w-full text-left px-8 py-6 text-3xl font-bold rounded-3xl transition-all ${
                        location.pathname === item.path
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-2xl'
                          : 'text-gray-800 hover:bg-gray-100'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}

                <div className="mt-16 text-center">
                  <p className="text-gray-600 mb-8 text-lg">Ready to start your project?</p>
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-block px-16 py-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-2xl font-bold rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    Get Quote Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navbar */}
      <div className="h-36 lg:h-44" />
    </>
  );
}