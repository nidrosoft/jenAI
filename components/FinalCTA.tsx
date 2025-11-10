'use client';

import { motion } from 'framer-motion';
import { HiArrowRight, HiCalendar } from 'react-icons/hi2';
import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function FinalCTA() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  return (
    <section className="section-padding bg-dark-lighter relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main Content */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Transform Your{' '}
            <span className="text-gradient glow-primary">Executive Operations?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join the waitlist for early access to JeniferAI
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button 
              onClick={() => setIsWaitlistOpen(true)}
              className="group px-8 py-4 bg-primary hover:bg-primary-dark text-black font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/50 flex items-center gap-2"
            >
              Join the Waitlist
              <HiArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-primary/30 hover:border-primary text-white font-semibold rounded-xl transition-all duration-300 hover:bg-primary/10 flex items-center gap-2">
              <HiCalendar size={20} />
              Schedule a Demo
            </button>
          </div>

          {/* Contact Info */}
          <div className="space-y-2">
            <p className="text-gray-400">
              Have questions? <a href="mailto:hello@jeniferai.com" className="text-primary hover:underline">hello@jeniferai.com</a>
            </p>
            <p className="text-sm text-gray-500">
              We&apos;re currently in private beta with select executive teams
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-gradient mb-2">20+</div>
              <div className="text-sm text-gray-400">Hours Saved Weekly</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-gradient mb-2">95%</div>
              <div className="text-sm text-gray-400">Satisfaction Rate</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-gradient mb-2">50+</div>
              <div className="text-sm text-gray-400">Executive Teams</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Waitlist Modal */}
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </section>
  );
}
