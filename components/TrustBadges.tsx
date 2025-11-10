'use client';

import { motion } from 'framer-motion';
import { HiShieldCheck, HiLockClosed, HiCheckBadge, HiGlobeAlt } from 'react-icons/hi2';

const badges = [
  {
    icon: HiShieldCheck,
    title: 'SOC 2 Type II',
    subtitle: 'Certified',
  },
  {
    icon: HiLockClosed,
    title: 'GDPR',
    subtitle: 'Compliant',
  },
  {
    icon: HiCheckBadge,
    title: 'ISO 27001',
    subtitle: 'Certified',
  },
  {
    icon: HiGlobeAlt,
    title: 'Enterprise',
    subtitle: 'Security',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-12 border-y border-dark-border bg-black/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-4">
            Trusted by Enterprise Organizations
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center justify-center p-6 rounded-xl bg-dark-card/50 border border-dark-border hover:border-primary/30 transition-all duration-300 group"
            >
              <badge.icon 
                size={32} 
                className="text-gray-500 group-hover:text-primary transition-colors mb-3" 
              />
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {badge.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {badge.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            Trusted by <span className="text-primary font-semibold">Fortune 500</span> companies and{' '}
            <span className="text-primary font-semibold">10,000+</span> executive assistants worldwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
