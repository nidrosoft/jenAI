'use client';

import { motion } from 'framer-motion';
import { HiSquares2X2, HiCpuChip, HiBookOpen } from 'react-icons/hi2';

const differentiators = [
  {
    icon: HiSquares2X2,
    title: 'Comprehensive Platform',
    subtitle: 'Beyond Calendar Management',
    description: 'Unlike point solutions, JeniferAI handles the full spectrum of executive operations',
  },
  {
    icon: HiCpuChip,
    title: 'AI-Driven Intelligence',
    subtitle: 'Predictive, Not Reactive',
    description: 'Learn patterns, anticipate needs, and provide intelligent suggestions before problems arise',
  },
  {
    icon: HiBookOpen,
    title: 'Institutional Knowledge Capture',
    subtitle: 'Preserve & Scale Expertise',
    description: 'Document preferences, relationships, and workflows to eliminate costly knowledge loss',
  },
];

export default function SolutionOverview() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"></div>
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
            One Platform. <span className="text-gradient">Complete Executive Operations.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            JeniferAI eliminates scattered workflows by centralizing everything executive teams need
          </p>
        </motion.div>

        {/* Differentiators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Card */}
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Icon Container */}
                <div className="mb-6 relative">
                  <div className="inline-flex p-5 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <item.icon size={40} className="text-primary"  />
                  </div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-sm text-primary font-medium">
                    {item.subtitle}
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Connection Line (for desktop) */}
              {index < differentiators.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
