'use client';

import { motion } from 'framer-motion';
import { HiCheckCircle, HiSparkles, HiShieldCheck } from 'react-icons/hi2';

const pricingTiers = [
  {
    icon: HiCheckCircle,
    name: 'Starter',
    price: 49,
    description: 'Basic features for individual executives',
    features: [
      'Essential integrations and automation',
      'Basic calendar optimization',
      'Task management',
      'Email support',
      'Mobile app access',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    icon: HiSparkles,
    name: 'Professional',
    price: 99,
    description: 'Full platform access for growing teams',
    features: [
      'Everything in Starter',
      'Advanced AI features and analytics',
      'Travel management',
      'Meeting briefs & preparation',
      'Priority support',
      'Custom workflows',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    icon: HiShieldCheck,
    name: 'Enterprise',
    price: 199,
    description: 'Custom features and dedicated support',
    features: [
      'Everything in Professional',
      'Advanced security and compliance',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantees',
      'Onboarding & training',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-3xl"></div>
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
            Simple, <span className="text-gradient">Transparent Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the plan that fits your executive team&apos;s needs
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: tier.popular ? 1.05 : 1.02 }}
              className={`group relative ${tier.popular ? 'md:-mt-4' : ''}`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-black text-sm font-bold rounded-full z-10">
                  Most Popular
                </div>
              )}

              <div className={`relative bg-dark-card border ${tier.popular ? 'border-primary' : 'border-dark-border'} rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300 ${tier.popular ? 'shadow-2xl shadow-primary/20' : ''}`}>
                {/* Icon */}
                <div className="mb-6 inline-flex p-4 bg-primary/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <tier.icon size={32} className="text-primary" />
                </div>

                {/* Plan Name */}
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{tier.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gradient">${tier.price}</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">per executive</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <HiCheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  tier.popular
                    ? 'bg-primary hover:bg-primary-dark text-black hover:scale-105 hover:shadow-xl hover:shadow-primary/50'
                    : 'border-2 border-primary/30 hover:border-primary text-white hover:bg-primary/10'
                }`}>
                  {tier.cta}
                </button>

                {/* Background Glow */}
                {tier.popular && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            All plans include setup assistance and training.{' '}
            <button className="text-primary hover:underline font-semibold">
              Request Pricing Details
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
