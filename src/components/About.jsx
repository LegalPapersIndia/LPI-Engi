'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, History, Award, Users, Globe } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">LPI Engineering</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pioneering precision engineering solutions with innovation, integrity, and excellence since 2005.
          </p>
        </motion.div>

        {/* Timeline + Mission/Vision Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Our History - Timeline Style */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <History className="w-10 h-10 text-blue-600" />
                <h3 className="text-3xl font-bold text-gray-900">Our Journey</h3>
              </div>

              <div className="space-y-8 relative before:absolute before:left-8 before:top-0 before:bottom-0 before:w-0.5 before:bg-blue-200">
                {[
                  { year: "2005", title: "Founded", desc: "Started as a small precision machining unit in New Delhi with 5 employees." },
                  { year: "2012", title: "ISO 9001 Certified", desc: "Achieved international quality standards and expanded manufacturing facility." },
                  { year: "2018", title: "Global Export Begins", desc: "Started serving clients in Germany, USA, and UAE with high-precision components." },
                  { year: "2025", title: "20 Years of Excellence", desc: "Now 500+ employees, 3 state-of-the-art plants, and trusted by 200+ global companies." }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex gap-6"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg z-10">
                        {item.year}
                      </div>
                    </div>
                    <div className="flex-1 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="space-y-10">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 md:p-10 rounded-2xl text-white shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-12 h-12" />
                <h3 className="text-3xl font-bold">Our Mission</h3>
              </div>
              <p className="text-lg leading-relaxed opacity-95">
                To deliver world-class engineering solutions through continuous innovation, 
                superior craftsmanship, and unwavering commitment to customer success — 
                setting new benchmarks in precision, quality, and reliability.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 md:p-10 rounded-2xl text-white shadow-2xl border border-gray-700"
            >
              <div className="flex items-center gap-4 mb-6">
                <Eye className="w-12 h-12 text-cyan-400" />
                <h3 className="text-3xl font-bold">Our Vision</h3>
              </div>
              <p className="text-lg leading-relaxed opacity-95">
                To be the most trusted global leader in precision engineering by 2030, 
                known for sustainable innovation, operational excellence, and creating lasting value 
                for our clients, employees, and communities.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats Counter */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Award, value: "500+", label: "Projects Delivered" },
            { icon: Users, value: "200+", label: "Global Clients" },
            { icon: Globe, value: "15+", label: "Countries Served" },
            { icon: History, value: "20 Years", label: "Of Excellence" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h4 className="text-4xl font-bold text-gray-900">{stat.value}</h4>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}