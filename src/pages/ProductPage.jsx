// pages/ProductPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  ShieldCheck, 
  Gauge, 
  Download, 
  Mail, 
  Phone,
  CheckCircle2,
  ChevronRight,
  Maximize2,
  Search
} from 'lucide-react';

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    requirement: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const productImages = [
    "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80",
    "https://d3fmssennfe86p.cloudfront.net/en-us/wp-content/uploads/sites/4/2024/03/Vs-3.png",
    "https://www.pwc.com/gx/en/brand-simplified/teaser-images-670/industrial-manufacturing/damil_119325-670.jpg"
  ];

  const features = [
    "Custom bore sizes up to 1000mm",
    "Stroke length up to 10 meters",
    "Pressure rating: 350 bar (5000 PSI)",
    "Hard chrome plated rods",
    "Double-acting / Single-acting options",
    "Integrated position sensors",
    "Cushioning at both ends",
    "Special seals for extreme temperatures"
  ];

  const specs = [
    { label: "Bore Diameter", value: "50mm – 1000mm" },
    { label: "Stroke Length", value: "Up to 10,000mm" },
    { label: "Working Pressure", value: "Up to 350 bar" },
    { label: "Rod Material", value: "EN8 / C45 / 42CrMo4 Hard Chrome Plated" },
    { label: "Tube Material", value: "ST52 / E355 Honed Tube" },
    { label: "Temperature Range", value: "-30°C to +120°C" },
    { label: "Mounting Styles", value: "Trunnion, Flange, Foot, Clevis" },
    { label: "Certification", value: "ISO 6020/6022, CE Marked" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', company: '', requirement: '' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-blue-950 via-slate-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              Heavy Duty <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Hydraulic Cylinders</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Engineered for extreme conditions — trusted by construction, mining, and steel industries worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <span className="px-6 py-3 bg-blue-600/20 border border-blue-400 rounded-full text-lg font-semibold">
                5000+ Units Delivered
              </span>
              <span className="px-6 py-3 bg-cyan-600/20 border border-cyan-400 rounded-full text-lg font-semibold">
                10-Year Warranty Available
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Main Image */}
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl group"
              >
                <img
                  src={productImages[selectedImage]}
                  alt="Heavy Duty Hydraulic Cylinder"
                  className="w-full h-96 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
                <button className="absolute bottom-6 right-6 p-4 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition">
                  <Maximize2 size={28} />
                </button>
              </motion.div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4 mt-6">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`rounded-2xl overflow-hidden border-4 transition-all ${
                      selectedImage === i ? 'border-blue-600 shadow-xl' : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Highlights */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Built for the Toughest Jobs
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Our hydraulic cylinders are designed and manufactured to withstand extreme pressure, heavy loads, and harsh environments — 
                delivering unmatched reliability in construction, mining, material handling, and steel plants.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {features.slice(0, 6).map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <CheckCircle2 className="w-8 h-8 text-green-500 flex-shrink-0" />
                    <span className="text-lg font-medium text-gray-800">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-6 mt-10">
                <a
                  href="/brochure-hydraulic-cylinder.pdf"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-cyan-500/40 flex items-center gap-3 hover:scale-105 transition-all"
                >
                  <Download size={24} /> Download Brochure
                </a>
                <a
                  href="#inquiry"
                  className="px-8 py-4 border-4 border-blue-600 text-blue-600 font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all"
                >
                  Get Custom Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Technical Specifications
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specs.map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all"
              >
                <h3 className="text-lg font-semibold text-gray-600 mb-3">{spec.label}</h3>
                <p className="text-2xl font-black text-blue-600">{spec.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Quick Inquiry Form */}
      <section id="inquiry" className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Need Custom Hydraulic Solution?
          </h2>
          <p className="text-xl mb-12 opacity-90">
            Tell us your requirements — get a quote within 4 hours
          </p>

          {isSubmitted && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-green-500/20 border-2 border-green-300 rounded-2xl p-6 inline-block"
            >
              <CheckCircle2 size={48} className="mx-auto mb-3" />
              <p className="text-2xl font-bold">Inquiry Sent! We'll contact you soon.</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Your Name *"
              required
              className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Email *"
              required
              className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="Phone"
              className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              placeholder="Company"
              className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <textarea
              name="requirement"
              value={formData.requirement}
              onChange={(e) => setFormData({...formData, requirement: e.target.value})}
              placeholder="Bore size, stroke, pressure, quantity..."
              rows="3"
              className="md:col-span-2 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white resize-none"
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="md:col-span-2 py-5 bg-white text-blue-600 font-bold text-xl rounded-2xl shadow-2xl hover:shadow-white/30 transition-all"
            >
              Send Inquiry Now <ChevronRight className="inline ml-2" />
            </motion.button>
          </form>
        </div>
      </section>
    </>
  );
}