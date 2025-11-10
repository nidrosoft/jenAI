'use client';

import { motion } from 'framer-motion';
import { HiBriefcase, HiUserGroup, HiChartBar } from 'react-icons/hi2';

const audiences = [
  {
    icon: HiBriefcase,
    title: 'For Executives',
    subtitle: 'Focus on Strategy',
    description: 'Gain 20%+ productivity improvement through seamless coordination and proactive support',
    benefits: ['Strategic focus', 'Reduced interruptions', 'Better decision velocity'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    icon: HiUserGroup,
    title: 'For Executive Assistants',
    subtitle: 'Become a Strategic Partner',
    description: 'Transform from task manager to strategic powerhouse with AI-powered intelligence',
    benefits: ['Reduced burnout', 'Enhanced capabilities', 'Career advancement'],
    color: 'from-primary/15 to-primary/5',
  },
  {
    icon: HiChartBar,
    title: 'For Chiefs of Staff',
    subtitle: 'Orchestrate Operations',
    description: 'Gain complete visibility and control over executive operations and team coordination',
    benefits: ['Better coordination', 'Scalable processes', 'Organizational alignment'],
    color: 'from-primary/10 to-primary/5',
  },
];

export default function TargetAudience() {
  return (
    <section className="section-padding bg-dark-lighter relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(20, 184, 166, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(20, 184, 166, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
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
            Built for <span className="text-gradient">High-Performing Executive Teams</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Designed specifically for the unique needs of C-level operations
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${audience.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 inline-flex p-5 bg-primary/10 rounded-2xl group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <audience.icon size={40} className="text-primary" />
                  </div>

                  {/* Badge */}
                  <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-sm text-primary font-medium mb-4">
                    {audience.subtitle}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {audience.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {audience.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-300 mb-3">Key Benefits:</p>
                    {audience.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        <span className="text-sm text-gray-400">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
