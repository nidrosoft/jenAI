'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How quickly can I get started with JeniferAI?',
        a: 'You can be up and running in under 10 minutes. Simply sign up, connect your calendar and email, and our AI will start learning your preferences immediately. Most teams see productivity gains within the first week.',
      },
      {
        q: 'Do I need technical expertise to use JeniferAI?',
        a: 'Not at all. JeniferAI is designed for executive assistants and executives, not IT teams. The interface is intuitive, and our onboarding process guides you through every step. Plus, our support team is always available to help.',
      },
    ],
  },
  {
    category: 'Security & Compliance',
    questions: [
      {
        q: 'Is my data secure with JeniferAI?',
        a: 'Absolutely. We are SOC 2 Type II certified, GDPR compliant, and ISO 27001 certified. All data is encrypted in transit and at rest using bank-level encryption. We never sell or share your data with third parties.',
      },
      {
        q: 'Where is my data stored?',
        a: 'Your data is stored in enterprise-grade data centers with 99.9% uptime SLA. You can choose your preferred data residency region (US, EU, or Asia-Pacific) to comply with local regulations.',
      },
    ],
  },
  {
    category: 'Pricing & Plans',
    questions: [
      {
        q: 'Can I try JeniferAI before committing?',
        a: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can also schedule a personalized demo with our team to see how JeniferAI fits your specific needs.',
      },
      {
        q: 'What happens if I need to cancel?',
        a: 'You can cancel anytime with no penalties. Your data will be available for export for 30 days after cancellation. We also offer a 30-day money-back guarantee if you\'re not satisfied.',
      },
    ],
  },
  {
    category: 'Integrations',
    questions: [
      {
        q: 'What tools does JeniferAI integrate with?',
        a: 'JeniferAI integrates with 50+ tools including Google Workspace, Microsoft 365, Salesforce, Slack, Zoom, and all major calendar and email providers. We also offer a robust API for custom integrations.',
      },
      {
        q: 'Can JeniferAI work with my existing workflow?',
        a: 'Yes. JeniferAI is designed to enhance, not replace, your current tools. It acts as a central command center that connects all your existing systems, making them work better together.',
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-dark-border rounded-2xl overflow-hidden bg-dark-card/50 hover:border-primary/30 transition-colors duration-300"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-primary/5 transition-colors duration-300"
      >
        <span className="text-lg font-semibold text-white pr-8">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <HiChevronDown size={24} className="text-primary" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-gray-400 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Frequently Asked{' '}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to know about JeniferAI. Can&apos;t find what you&apos;re looking for?{' '}
            <a href="mailto:hello@jeniferai.com" className="text-primary hover:underline">
              Contact our team
            </a>
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-bold text-primary mb-6"
              >
                {category.category}
              </motion.h3>
              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => (
                  <FAQItem key={faqIndex} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 rounded-3xl glass-effect border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-400 mb-6">
              Our team is here to help you find the perfect solution for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 btn-gradient-premium text-black font-semibold rounded-xl shiny-border"
              >
                Schedule a Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 glass-effect border border-primary/30 text-white font-semibold rounded-xl hover:border-primary"
              >
                Contact Sales
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
