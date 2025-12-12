'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: "Precision Engineering Excellence",
    subtitle: "Innovating the Future of Industrial Solutions",
    description: "Delivering cutting-edge engineering services with unmatched quality and reliability for over 20 years.",
    button1: { text: "Explore Services", href: "/services" },
    button2: { text: "Get Quote", href: "/contact" },
    image: "https://cdn.mos.cms.futurecdn.net/HFUAjfbamNhbM8dsNSQW3D.jpg"
  },
  {
    id: 2,
    title: "Advanced Manufacturing Solutions",
    subtitle: "From Concept to Reality",
    description: "We transform ideas into high-performance products using state-of-the-art technology and expert craftsmanship.",
    button1: { text: "View Products", href: "/products" },
    button2: { text: "Contact Us", href: "/contact" },
    image: "https://cdn.borntoengineer.com/2024/09/thisisengineering-ZPeXrWxOjRQ-unsplash.jpg"
  },
  {
    id: 3,
    title: "Sustainable Engineering Innovation",
    subtitle: "Building Tomorrow Today",
    description: "Committed to eco-friendly practices and energy-efficient solutions that power a sustainable future.",
    button1: { text: "Learn More", href: "/about" },
    button2: { text: "Our Projects", href: "/projects" },
    image: "https://www.sunconengineers.com/wp-content/uploads/2022/10/Construction-Project-Management-Companies-900x400.jpg"
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000); 

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Background Image with Dark Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="max-w-4xl text-white"
              >
                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-yellow-400 font-semibold text-lg md:text-xl uppercase tracking-widest mb-4"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                {/* Main Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 1 }}
                  className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 drop-shadow-2xl"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl leading-relaxed"
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="flex flex-wrap gap-5"
                >
                  <Link
                    to={slides[currentSlide].button1.href}
                    className="px-9 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    {slides[currentSlide].button1.text}
                  </Link>
                  <a
                    href={slides[currentSlide].button2.href}
                    className="px-9 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold rounded-xl shadow-2xl backdrop-blur-sm transform hover:scale-105 transition-all duration-300"
                  >
                    {slides[currentSlide].button2.text}
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={goPrev}
        className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-20 group"
        aria-label="Previous slide"
      >
        <div className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 group-hover:bg-white/30 transition-all duration-300">
          <ChevronLeft className="w-8 h-8 text-white" />
        </div>
      </button>

      <button
        onClick={goNext}
        className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 group"
        aria-label="Next slide"
      >
        <div className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 group-hover:bg-white/30 transition-all duration-300">
          <ChevronRight className="w-8 h-8 text-white" />
        </div>
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-500 ${
              index === currentSlide
                ? "w-12 h-3 bg-white rounded-full shadow-lg"
                : "w-3 h-3 bg-white/50 hover:bg-white/80 rounded-full"
            }`}
          />
        ))}
      </div>
    </section>
  );
}