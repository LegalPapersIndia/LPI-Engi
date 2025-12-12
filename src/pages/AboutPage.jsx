'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Award, 
  Target, 
  Users, 
  ShieldCheck,
  Factory,
  Globe,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function AboutPage() {
  const timeline = [
    { year: "2005", title: "Foundation", desc: "Started as a precision machining unit in New Delhi with 5 skilled engineers and a vision to redefine quality." },
    { year: "2010", title: "First Major Expansion", desc: "Acquired 25,000 sq.ft. facility and introduced CNC 5-axis machining capabilities." },
    { year: "2015", title: "ISO 9001:2015 Certified", desc: "Achieved international quality certification and began serving defense aerospace sectors." },
    { year: "2019", title: "Global Export Begins", desc: "Started exports to Germany, USA, UAE. Built dedicated export-quality inspection lab." },
    { year: "2022", title: "3rd Manufacturing Plant", desc: "Inaugurated state-of-the-art Plant III with robotic automation and clean-room assembly." },
    { year: "2025", title: "20 Years of Excellence", desc: "500+ employees, 3 plants, serving 200+ global clients with zero-compromise quality." }
  ];

  const values = [
    { icon: ShieldCheck, title: "Uncompromising Quality", desc: "Every component undergoes 7-stage inspection with full traceability." },
    { icon: Target, title: "Precision First", desc: "Tolerances up to ±0.003 mm — because perfection isn't optional." },
    { icon: Users, title: "Client-Centric Approach", desc: "Your success is our priority. 24/7 support, on-time delivery, every time." },
    { icon: Globe, title: "Sustainable Future", desc: "100% renewable energy in Plant III, zero-waste initiatives in progress." }
  ];

  const certifications = [
    "ISO 9001:2015", "AS9100D (Aerospace)", "IATF 16949 (Automotive)", 
    "API 6A 20C", "PED 2014/68/EU", "NADCAP Welding", "OHSAS 18001"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-black text-white">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-8"
          >
            Built on Precision.<br />
            Driven by <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200"
          >
            20 Years • 500+ Experts • 15 Countries • 10,000+ Components Delivered
          </motion.p>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Journey Since 2005
            </h2>
            <p className="text-xl text-gray-600">From a small workshop to a global precision engineering leader</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-3 border border-gray-100">
                  <div className="text-5xl font-black text-blue-600 mb-4">{item.year}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
                {i < i < timeline.length - 1 && (
                  <div className="hidden lg:block absolute top-32 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-transparent opacity-30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that define everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                className="text-center"
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl flex items-center justify-center shadow-xl">
                  <value.icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Stats */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: Factory, value: "3", label: "Manufacturing Plants" },
              { icon: Building2, value: "75,000+", label: "Sq.Ft. Facility" },
              { icon: Users, value: "500+", label: "Skilled Engineers" },
              { icon: Globe, value: "15+", label: "Countries Served" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <stat.icon className="w-16 h-16 mx-auto mb-4 opacity-90" />
                <div className="text-5xl font-black mb-2">{stat.value}</div>
                <div className="text-xl opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-16">Certifications & Compliance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-xl border-2 border-dashed border-gray-300 hover:border-blue-400 transition-all"
              >
                <Award className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                <p className="font-bold text-gray-800">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-100">
        <div className="text-center px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Ready to Experience<br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">LPI Excellence?</span>
          </h2>
          <p className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Join 200+ industry leaders who trust us with their most critical components.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/contact"
              className="px-12 py-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-cyan-500/40 transform hover:scale-105 transition-all duration-300"
            >
              Start Your Project <ArrowRight className="inline ml-2" />
            </a>
            <a
              href="/brochure.pdf"
              className="px-12 py-6 border-4 border-blue-600 text-blue-600 text-xl font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              Download Company Profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}