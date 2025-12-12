'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Rajesh Kumar",
    position: "Procurement Head",
    company: "Larsen & Toubro Ltd.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    text: "LPI Engineering delivered our critical turbine components 12 days ahead of schedule with zero defects. Their attention to detail and proactive communication saved us over ₹45 lakhs in downtime costs."
  },
  {
    name: "Anita Sharma",
    position: "Plant Manager",
    company: "Tata Steel",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    text: "We've been partnering with LPI for 8 years. Their reverse engineering team recreated obsolete imported parts at 60% lower cost while improving material strength. Truly world-class precision."
  },
  {
    name: "Michael Müller",
    position: "Technical Director",
    company: "Siemens Energy Germany",
    image: "https://randomuser.me/api/portraits/men/68.jpg",
    rating: 5,
    text: "The quality of LPI's 5-axis machined components exceeds European standards. Their ISO-certified processes and on-time delivery make them our preferred supplier in India."
  },
  {
    name: "Vikram Singh",
    position: "Project Director",
    company: "Adani Power",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    rating: 5,
    text: "During our emergency boiler shutdown, LPI mobilized a team within 6 hours and fabricated replacement parts overnight. Their 24/7 support literally kept our 660 MW unit running."
  },
  {
    name: "Priya Desai",
    position: "Quality Head",
    company: "BHEL",
    image: "https://randomuser.me/api/portraits/women/67.jpg",
    rating: 5,
    text: "LPI's CMM reports and material certificates are accepted without re-inspection by our auditors. Their documentation and traceability are at par with the best global manufacturers."
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  // Auto-rotate every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-blue-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real words from industry leaders who trust LPI Engineering for mission-critical projects.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl shadow-2xl p-10 md:p-16 border border-gray-100"
            >
              <Quote className="w-16 h-16 text-blue-100 absolute top-8 left-8" />

              <div className="grid md:grid-cols-3 gap-10 items-center">
                {/* Client Photo + Info */}
                <div className="text-center md:text-left">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-32 h-32 rounded-full mx-auto md:mx-0 object-cover border-4 border-blue-100 shadow-lg"
                  />
                  <h4 className="mt-6 text-2xl font-bold text-gray-900">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-lg text-blue-600 font-medium">
                    {testimonials[current].position}
                  </p>
                  <p className="text-gray-600">{testimonials[current].company}</p>

                  {/* Stars */}
                  <div className="flex gap-1 justify-center md:justify-start mt-4">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="md:col-span-2">
                  <p className="text-xl md:text-2xl leading-relaxed text-gray-700 italic">
                    "{testimonials[current].text}"
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 bg-white shadow-xl rounded-full p-4 hover:bg-blue-600 hover:text-white transition-all"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 bg-white shadow-xl rounded-full p-4 hover:bg-blue-600 hover:text-white transition-all"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 ${
                  i === current
                    ? "w-12 h-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                    : "w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Counter */}
        <div className="text-center mt-20">
          <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            200+ Happy Clients • 500+ Projects • 20 Years of Trust
          </p>
        </div>
      </div>
    </section>
  );
}