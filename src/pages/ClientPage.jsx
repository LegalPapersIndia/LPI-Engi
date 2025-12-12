import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Globe, 
  Award, 
  Users, 
  Shield,
  Zap,
  ArrowRight,
  Phone
} from 'lucide-react';

const clientLogos = [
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

export default function ClientPage() {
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
              Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Industry Leaders</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Proud to serve India's most respected engineering, power, and manufacturing giants
            </p>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <span className="px-8 py-4 bg-blue-600/20 backdrop-blur-sm border border-blue-400/50 rounded-full text-lg font-semibold">
                200+ Active Clients
              </span>
              <span className="px-8 py-4 bg-cyan-600/20 backdrop-blur-sm border border-cyan-400/50 rounded-full text-lg font-semibold">
                15+ Countries Served
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logos Grid — With Real Logos */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Valued Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are honored to work with India's largest and most respected industrial organizations
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center justify-items-center">
            {clientLogos.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -8 }}
                className="group relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-blue-300 w-40 h-40 flex items-center justify-center">
                  <img 
                    src={client.logo} 
                    alt={client.name}
                    className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                {/* Optional: Show name on hover */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap">
                  {client.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Factors */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-20">
            Why Fortune 500 Companies Choose LPI
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Shield, title: "Unmatched Reliability", desc: "20+ years of zero-critical-failure supply record" },
              { icon: Zap, title: "Fastest Response Time", desc: "98.7% on-time delivery across 5000+ orders" },
              { icon: Award, title: "Global Certifications", desc: "ISO 9001, AS9100D, API 6A, CE, NADCAP" },
              { icon: Users, title: "Long-Term Trust", desc: "Average partnership duration: 8+ years" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center group"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              Join India's Leading Companies
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
              Become part of our growing family of satisfied, long-term partners
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <a
                href="/contact"
                className="px-14 py-6 bg-white text-blue-600 font-bold text-xl rounded-2xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                Start Your Project Today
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