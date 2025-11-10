'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { HiArrowRight, HiPlayCircle } from 'react-icons/hi2';
import { fadeInUp, staggerContainer, staggerItem, revealWithBlur } from '@/lib/premium-animations';
import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function Hero() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-mesh">
      {/* Animated Background with Parallax */}
      <motion.div 
        className="absolute inset-0 overflow-hidden"
        style={{ y }}
      >
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl"
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        className="relative z-10 container-custom text-center"
        style={{ opacity }}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Headline */}
          <motion.h1
            variants={revealWithBlur}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight text-white"
          >
            Unlock Executive{' '}
            <span className="text-gradient-premium glow-primary-strong">Throughput Excellence</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={staggerItem}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Transform Executive Assistants into strategic powerhouses with AI-powered automation,
            intelligent insights, and seamless coordination
          </motion.p>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base md:text-lg text-gray-500 mb-12 max-w-3xl mx-auto"
          >
            A comprehensive command center that brings together scheduling, communication, tasks,
            travel, and institutional knowledge into one intuitive platform
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button 
              onClick={() => setIsWaitlistOpen(true)}
              className="group px-8 py-4 btn-gradient-premium text-black font-semibold rounded-xl flex items-center gap-2 shiny-border"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Join the Waitlist
              <HiArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              className="px-8 py-4 glass-effect text-white font-semibold rounded-xl flex items-center gap-2 border border-primary/30 hover:border-primary"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <HiPlayCircle size={20} />
              See How It Works
            </motion.button>
          </motion.div>

          {/* Hero Visual Placeholder */}
          <motion.div
            variants={fadeInUp}
            className="mt-20 relative"
          >
            <motion.div 
              className="relative rounded-3xl overflow-hidden shiny-border card-glow bg-gradient-to-br from-dark-card to-dark-lighter p-8"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-transparent rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <HiPlayCircle size={48} className="text-primary" />
                  </div>
                  <p className="text-gray-400">Dashboard Preview</p>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="absolute bottom-4 left-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          ></motion.div>
        </div>
      </motion.div>

      {/* Waitlist Modal */}
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </section>
  );
}
