'use client';

import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Instagram,
  ChevronUp
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#team' },
      { name: 'Careers', href: '#careers' },
      { name: 'Certifications', href: '#certifications' },
    ],
    services: [
      { name: 'Mechanical Design', href: '#services' },
      { name: 'Fabrication', href: '#services' },
      { name: 'Precision Machining', href: '#services' },
      { name: 'Project Management', href: '#services' },
    ],
    resources: [
      { name: 'Blog', href: '#blog' },
      { name: 'Case Studies', href: '#cases' },
      { name: 'Whitepapers', href: '#resources' },
      { name: 'FAQs', href: '#faq' },
    ]
  };

  return (
    <footer className="bg-gray-950 text-gray-900 text-white mt-20">
      {/* Main Footer */}
      <div className="border-t border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Company Info & Logo */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent mb-6">
                LPI Engineering
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                Leading the industry with precision engineering, innovative solutions, and unwavering commitment to quality since 2005.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin size={20} className="text-blue-400" />
                  <span>Plot No. 45, Industrial Area Phase II,<br />New Delhi - 110020, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-blue-400" />
                  <a href="tel:+911234567890" className="hover:text-blue-400 transition">+91 123 123 456 7890</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={20} className="text-blue-400" />
                  <a href="mailto:info@lpiengineering.com" className="hover:text-blue-400 transition">
                    info@lpiengineering.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-blue-400">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-white transition duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6 text-blue-400">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-white transition duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6 text-blue-400">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-white transition duration-300">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Media */}
              <div className="mt-10">
                <p className="text-sm text-gray-500 mb-4">Connect with us</p>
                <div className="flex gap-4">
                  {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="p-3 bg-gray-800 rounded-lg hover:bg-blue-600 transition-all duration-300"
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/40 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 LPI Engineering Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
            <a href="#terms" className="text-gray-400 hover:text-white transition">Terms of Service</a>
            <a href="#sitemap" className="text-gray-400 hover:text-white transition">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 p-4 bg-blue-600 hover:bg-blue-700 rounded-full shadow-2xl transition-all duration-300"
        aria-label="Back to top"
      >
        <ChevronUp size={28} />
      </motion.button>
    </footer>
  );
}