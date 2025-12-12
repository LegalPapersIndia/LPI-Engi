'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  Cpu, 
  Factory, 
  ShieldCheck, 
  Gauge, 
  Settings,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function ProductsServices() {
  const [activeTab, setActiveTab] = useState('services');

  const services = [
    {
      icon: Wrench,
      title: "Precision Machining",
      desc: "CNC turning, milling, grinding & EDM with tolerances up to ±0.005 mm",
      features: ["5-Axis CNC", "Exotic Alloys", "24/7 Production"]
    },
    {
      icon: Factory,
      title: "Heavy Fabrication",
      desc: "Structural steel, pressure vessels & custom industrial assemblies",
      features: ["ASME Certified", "Up to 50 Tons", "NDT Testing"]
    },
    {
      icon: Cpu,
      title: "Automation & Robotics",
      desc: "Design & integration of industrial automation systems",
      features: ["PLC Programming", "SCADA", "Robotic Welding"]
    },
    {
      icon: Settings,
      title: "Reverse Engineering",
      desc: "3D scanning & reproduction of legacy parts with full documentation",
      features: ["FARO Arm Scanning", "CMMahr CMM Validation", "Material Analysis"]
    },
    {
      icon: Gauge,
      title: "Quality Assurance & Testing",
      desc: "Complete metrology lab with material testing services",
      features: ["Zeiss CMM Inspection", "UT/RT/MPT", "Hydrostatic Testing"]
    },
    {
      icon: ShieldCheck,
      title: "Maintenance & Overhaul",
      desc: "On-site repair, refurbishment & shutdown services",
      features: ["24×7 Emergency Support", "Predictive Maintenance", "Spares Management"]
    }
  ];

  const products = [
    {
      title: "Heavy Duty Hydraulic Cylinders",
      category: "Construction & Mining",
      desc: "Custom double-acting cylinders up to 1000mm bore & 10m stroke with hard chrome rods.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYTd56Es6By9BNIqG0Gt-ZcMwFs5EvohgWEQ&s"
    },
    {
      title: "Turbine Rotor Shafts",
      category: "Power Generation",
      desc: "Precision-forged & machined shafts for steam/gas turbines with G1.0 balance grade.",
      image: "https://etimg.etb2bimg.com/photo/66598854.cms"
    },
    {
      title: "API 6A Wellhead Valve Bodies",
      category: "Oil & Gas",
      desc: "Gate valve bodies in F22, Inconel 625, Duplex for sour service up to 15,000 PSI.",
      image: "https://www.danfoss.com/media/5630/oil_and_gas_1120x747.jpg?anchor=center&mode=crop&width=520"
    },
    {
      title: "Aerospace Landing Gear Components",
      category: "Aviation & Defense",
      desc: "Titanium & high-strength aluminum parts with AS9100D NADCAP approval.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRWz7rEUqGF9RWwF5TscyTWoq3sTyGs6YhlQ&s"
    },
    {
      title: "Industrial Gearbox Housings",
      category: "Power Transmission",
      desc: "Cast SG iron gearbox casings with full machining, painting assembly.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs51O1ScCKHpLAtllZPqcs4Jhk4i0xVLAFyQ&s"
    },
    {
      title: "Dished Ends Pressure Vessel Heads",
      category: "Petrochemical & Refinery",
      desc: "Elliptical, hemispherical torispherical heads up to 5000mm dia 100mm thick.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_uJE2lGPCcQU-SOzCZVqvW2ScAke0iGdMUQ&s"
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Products Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From precision components to turnkey projects — engineered for performance, built to last.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-white border border-gray-200 p-1.5 rounded-2xl shadow-md">
            <button
              onClick={() => setActiveTab('services')}
              className={`px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === 'services'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Our Services
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === 'products'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Our Products
            </button>
          </div>
        </div>

        {/* Services Grid */}
        {activeTab === 'services' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                whileHover={{ y: -16, scale: 1.02 }}
                className="group relative bg-white rounded-2xl p-8 shadow-xl border border-gray-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
                >
                  Explore Service <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Products Grid - Enhanced with Images */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                whileHover={{ y: -12 }}
                className="group relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 hover:border-blue-400 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-6 left-6 px-4 py-2 bg-cyan-600 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    {product.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{product.desc}</p>
                </div>

                {/* Hover CTA Panel */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex items-end">
                  <div className="p-8 text-white">
                    <p className="text-xl font-bold mb-2">Ready for Custom Order?</p>
                    <p className="opacity-90 mb-4">Get technical drawing • Instant quote • Fast delivery</p>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-3 font-bold text-white hover:gap-5 transition-all"
                    >
                      Inquire Now <ArrowRight className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-24"
        >
        </motion.div>
      </div>
    </section>
  );
}