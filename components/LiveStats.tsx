'use client';

import { motion } from 'framer-motion';
import { HiUsers, HiCheckCircle, HiClock, HiStar } from 'react-icons/hi2';
import { useEffect, useState } from 'react';

const stats = [
  {
    icon: HiUsers,
    value: 10000,
    suffix: '+',
    label: 'Executive Assistants',
    color: 'from-primary to-primary-light',
  },
  {
    icon: HiCheckCircle,
    value: 2500000,
    suffix: '+',
    label: 'Tasks Automated',
    color: 'from-teal-400 to-cyan-400',
  },
  {
    icon: HiClock,
    value: 500,
    suffix: '+',
    label: 'Hours Saved Today',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    icon: HiStar,
    value: 95,
    suffix: '%',
    label: 'Customer Satisfaction',
    color: 'from-cyan-400 to-primary',
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function LiveStats() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-dark-lighter to-black opacity-50"></div>
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powering Executive Excellence{' '}
            <span className="text-gradient">Worldwide</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Join thousands of high-performing teams already using JeniferAI
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="relative group"
            >
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className="relative mb-4">
                  <stat.icon size={40} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Value */}
                <div className="relative">
                  <div className="text-4xl md:text-5xl font-bold text-gradient-premium mb-2">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </p>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-primary/0 group-hover:bg-primary/5 transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-2 mt-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-primary rounded-full"
          ></motion.div>
          <p className="text-sm text-gray-500">
            Live stats • Updated in real-time
          </p>
        </motion.div>
      </div>
    </section>
  );
}
