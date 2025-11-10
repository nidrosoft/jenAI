'use client';

import { motion } from 'framer-motion';
import { 
  HiUser, 
  HiCalendar, 
  HiCheckCircle, 
  HiBell, 
  HiPaperAirplane, 
  HiDocumentText,
  HiStar,
  HiChartBar,
  HiCog
} from 'react-icons/hi2';

const features = [
  {
    icon: HiUser,
    title: 'Smart Executive Profiles',
    description: 'Capture communication styles, preferences, work habits, travel requirements, and relationship mapping',
    category: 'Core Operations',
  },
  {
    icon: HiCalendar,
    title: 'Intelligent Scheduling',
    description: 'AI-powered calendar optimization, conflict detection, and automated meeting coordination',
    category: 'Core Operations',
  },
  {
    icon: HiCheckCircle,
    title: 'Streamlined Approvals',
    description: 'Full task management with intelligent rules, executive approval workflows, and deadline tracking',
    category: 'Core Operations',
  },
  {
    icon: HiBell,
    title: 'Intelligent Alerts',
    description: 'Context-aware notifications for schedule changes, urgent communications, and travel impacts',
    category: 'Communication & Travel',
  },
  {
    icon: HiPaperAirplane,
    title: 'Complete Travel Coordination',
    description: 'Flight booking, hotel management, drive time calculation, and loyalty program integration',
    category: 'Communication & Travel',
  },
  {
    icon: HiDocumentText,
    title: 'AI-Generated Briefs',
    description: 'Automatic meeting preparation with attendee research, talking points, and context summaries',
    category: 'Communication & Travel',
  },
  {
    icon: HiStar,
    title: 'Never Miss Important Dates',
    description: 'Track birthdays, anniversaries, contract renewals, and personal milestones with smart reminders',
    category: 'Analytics & Automation',
  },
  {
    icon: HiChartBar,
    title: 'Executive Analytics',
    description: 'Meeting patterns, time allocation, communication insights, and productivity optimization',
    category: 'Analytics & Automation',
  },
  {
    icon: HiCog,
    title: 'Smart Automation',
    description: 'Intelligent rules and triggers that automate repetitive tasks across all platforms',
    category: 'Analytics & Automation',
  },
];

export default function CoreFeatures() {
  return (
    <section id="features" className="section-padding bg-dark-lighter relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(20, 184, 166, 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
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
            Everything Executive Teams Need{' '}
            <span className="text-gradient">in One Place</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Streamline complex workflows with intelligent automation
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative bg-dark-card border border-dark-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Category Badge */}
              <div className="absolute top-4 right-4 px-2 py-1 bg-primary/10 rounded text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {feature.category}
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <feature.icon size={28} className="text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
