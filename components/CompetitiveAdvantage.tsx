'use client';

import { motion } from 'framer-motion';
import { HiSquares2X2, HiCpuChip, HiBookOpen, HiDevicePhoneMobile } from 'react-icons/hi2';

const advantages = [
  {
    icon: HiSquares2X2,
    title: 'Comprehensive vs. Point Solutions',
    description: 'While competitors focus on calendar management, we handle the full spectrum of executive operations',
  },
  {
    icon: HiCpuChip,
    title: 'AI-Driven Intelligence',
    description: 'Multi-model AI architecture learns patterns and provides predictive insights, not just reactive responses',
  },
  {
    icon: HiBookOpen,
    title: 'Institutional Knowledge Preservation',
    description: 'Capture and preserve executive preferences, relationships, and workflows to eliminate costly turnover',
  },
  {
    icon: HiDevicePhoneMobile,
    title: 'Mobile-First Executive Experience',
    description: 'Purpose-built mobile app designed specifically for executive decision-making on the go',
  },
];

export default function CompetitiveAdvantage() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Why <span className="text-gradient">JeniferAI Wins</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The only comprehensive AI-powered executive operations platform
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300">
                {/* Icon */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <advantage.icon size={36} className="text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {advantage.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {advantage.description}
                </p>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
