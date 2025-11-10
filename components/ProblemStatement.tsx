'use client';

import { motion } from 'framer-motion';
import { HiLink, HiArrowPath, HiDocumentText, HiUsers, HiExclamationTriangle, HiClock } from 'react-icons/hi2';

const problems = [
  {
    icon: HiLink,
    title: 'Fragmented Data & Communication',
    description: 'Working across disconnected tools creates information gaps, missed updates, and delays in communication',
  },
  {
    icon: HiArrowPath,
    title: 'Manual, Repetitive Work',
    description: 'Constant task switching and administrative work interrupt focus and reduce time for strategic priorities',
  },
  {
    icon: HiDocumentText,
    title: 'Inefficient Task Management',
    description: 'Managing hundreds of moving parts across emails, calendars, and to-do lists leads to missed details',
  },
  {
    icon: HiClock,
    title: 'Reactive vs. Proactive Support',
    description: 'Without predictive insights, EAs constantly react to issues instead of anticipating needs and preventing problems',
  },
  {
    icon: HiUsers,
    title: 'Costly Knowledge Handoffs',
    description: 'New EAs face steep learning curves due to inefficient onboarding and knowledge transfer',
  },
  {
    icon: HiExclamationTriangle,
    title: 'Hidden Cost of Burnout',
    description: 'Inadequate tools and overwhelming workload accelerate EA turnover, losing valuable institutional knowledge',
  },
];

export default function ProblemStatement() {
  return (
    <section className="section-padding bg-dark-lighter relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            High-Performing Executive Teams Need{' '}
            <span className="text-gradient">Better Tools</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Current workflows create inefficiency, missed opportunities, and EA burnout
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-dark-card border border-dark-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex p-4 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <problem.icon size={32} className="text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {problem.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {problem.description}
              </p>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-primary/5 transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
