// src/pages/ServicePage.jsx — THE BEST PROFESSIONAL VERSION
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  Factory, 
  Cpu, 
  Settings, 
  Gauge, 
  ShieldCheck,
  ArrowRight,
  Phone,
  CheckCircle2
} from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: "Precision CNC Machining",
    desc: "High-precision 5-axis CNC machining with tolerances up to ±0.003mm. Expertise in exotic alloys for aerospace, defense, and medical, and automotive industries."
  },
  {
    icon: Factory,
    title: "Heavy Fabrication & Welding",
    desc: "Structural steel fabrication, pressure vessels, heat exchangers, and skids. ASME U-Stamp certified with complete NDT capabilities including RT, UT, MPT & DPT."
  },
  {
    icon: Cpu,
    title: "Industrial Automation",
    desc: "Turnkey automation solutions including PLC programming, SCADA systems, HMI design, robotic integration, and Industry 4.0 ready smart manufacturing systems."
  },
  {
    icon: Settings,
    title: "Reverse Engineering",
    desc: "3D scanning, CAD modeling, and manufacturing of obsolete spare parts with full material analysis, hardness testing, and documentation support."
  },
  {
    icon: Gauge,
    title: "Quality Inspection & Testing",
    desc: "State-of-the-art metrology lab with Zeiss CMM, surface finish testing, hardness measurement, and non-destructive testing for zero-defect delivery."
  },
  {
    icon: ShieldCheck,
    title: "Field Service & Maintenance",
    desc: "24×7 emergency breakdown support, annual maintenance contracts, predictive maintenance, and spare parts management across India."
  }
];

export default function ServicePage() {
  return (
    <>
      {/* Premium Hero */}
      <section className="relative pt-36 pb-32 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8">
              Our
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
                Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
              End-to-end engineering solutions built on precision, quality, and decades of manufacturing excellence.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <div className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl">
                <p className="text-lg font-semibold">5000+ Projects Delivered</p>
              </div>
              <div className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl">
                <p className="text-lg font-semibold">ISO 9001 & AS9100 Certified</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Cards — Premium & Consistent */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.7 }}
                whileHover={{ y: -16, scale: 1.03 }}
                className="group relative"
              >
                {/* Subtle glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition duration-700" />
                
                <div className="relative bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-500 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-10 h-10 text-blue-600" />
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-5">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {service.desc}
                  </p>

                  <a
                    href="/contact"
                    className="mt-10 inline-flex items-center gap-3 text-blue-600 font-bold text-lg hover:gap-5 transition-all duration-300"
                  >
                    Explore Service
                    <ArrowRight className="w-6 h-6" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "5000+", label: "Projects Delivered" },
              { value: "20+ Years", label: "Industry Experience" },
              { value: "200+", label: "Global Clients" },
              { value: "ISO Certified", label: "Quality Assured" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
              >
                <div className="text-5xl md:text-6xl font-black text-blue-600 mb-4">
                  {stat.value}
                </div>
                <div className="text-xl font-semibold text-gray-700">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA — Clean & Powerful */}
      <section className="py-32 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
              Our engineering experts are available for consultation and custom manufacturing solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <a
                href="/contact"
                className="px-14 py-6 bg-white text-blue-600 font-bold text-xl rounded-2xl hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                Request Free Consultation
              </a>
              <a
                href="tel:+917505266931"
                className="px-14 py-6 border-4 border-white text-white font-bold text-xl rounded-2xl hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center gap-4"
              >
                <Phone className="w-7 h-7" />
                Call Now: +91 75052 66931
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}