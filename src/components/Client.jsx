'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Shield, 
  Globe, 
  Award,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';


const clients = [
  { name: "Siemens", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKHlxCyNGhihgrfAruJjvkxPFGUfNW9wpSDg&s" },
  { name: "Tata Steel", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXa0diS9ang5uIY8jMm8b1izR_0XzPrQABIA&s" },
  { name: "Larsen & Toubro", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFdapMC5hZqQLiozVQ9YjyXgAjtFqnj-ZKuw&s" },
  { name: "BHEL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-3awRXjE9uSTaeYr3TpxSJ-65RjxnqSNTLQ&s" },
  { name: "Bosch India", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnnXUWet_ROUKxPMGlDSjhs1eqLlk11ruH5w&s" },
  { name: "Reliance Industries", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/Reliance_Industries.svg/250px-Reliance_Industries.svg.png" },
  { name: "Adani Power", logo: "https://media.licdn.com/dms/image/v2/C510BAQGqZqAVCWx9Cw/company-logo_200_200/company-logo_200_200/0/1630586066655/adani_power_limited_logo?e=2147483647&v=beta&t=KMWBJC_bA8QHjZHpuMeLVOFFBJFalHgHPtB0SufGuQU" },
  { name: "Thermax", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpjIcJrpdsFCP8Ji_pqs2KNX3Sr9FbYRRsiA&s" },
  { name: "GE India", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8NxDFZgEci2lcKwlq50j2sJR3k5IP7cgxEg&s" },
  { name: "NTPC", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg4xFyiVGjhGonPecwLpbal6HNSJ6EPeI_mQ&s" },
  { name: "JSW Steel", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3FtByDhMPIStXq3PlK1MQ1H_6WfAnxEMbnQ&s" },
  { name: "Hindustan Aeronautics", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoTZR4LDAmaJkuKcWksaq0Irim4Wp8pG2hPg&s" },
];

export default function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const logosPerView = 6;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + logosPerView >= clients.length ? 0 : prev + logosPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(clients.length - logosPerView, 0) : prev - logosPerView
    );
  };

  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proudly serving 200+ global companies with precision-engineered solutions that power critical operations worldwide.
          </p>
        </motion.div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: Award, text: "ISO 9001:2015 Certified" },
            { icon: Shield, text: "20+ Years Experience" },
            { icon: Globe, text: "Exports to 15+ Countries" },
            { icon: Building2, text: "500+ Successful Projects" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <item.icon className="w-12 h-12 text-blue-600 mb-4" />
              <p className="font-semibold text-gray-800">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Client Logo Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * (100 / logosPerView)}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className="w-1/3 md:w-1/6 flex-shrink-0 px-6 py-8"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, y: -8 }}
                    className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 flex items-center justify-center h-32 transition-all duration-300 hover:shadow-2xl"
                  >
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-w-full max-h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden items-center justify-center w-full h-full">
                      <span className="text-2xl font-bold text-gray-400">{client.name}</span>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-xl rounded-full p-3 hover:bg-blue-600 hover:text-white transition-all z-10"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-xl rounded-full p-3 hover:bg-blue-600 hover:text-white transition-all z-10"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* CTA at Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-2xl font-semibold text-gray-800 mb-6">
            Ready to Join Our Success Story?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-lg rounded-xl shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300"
          >
            Start Your Project Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}