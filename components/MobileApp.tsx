'use client';

import { motion } from 'framer-motion';
import { HiCheckCircle, HiDocumentText, HiBellAlert, HiBell, HiMapPin } from 'react-icons/hi2';

const mobileFeatures = [
  {
    icon: HiCheckCircle,
    title: 'Quick Approvals',
    description: 'Swipe to approve expenses, contracts, and requests',
  },
  {
    icon: HiDocumentText,
    title: 'Meeting Briefs',
    description: 'Instant access to attendee information and talking points',
  },
  {
    icon: HiBellAlert,
    title: 'Real-Time Coordination',
    description: 'Live updates on schedule changes and travel alerts',
  },
  {
    icon: HiBell,
    title: 'Smart Notifications',
    description: 'Context-aware alerts that respect meeting status',
  },
  {
    icon: HiMapPin,
    title: 'Status Sharing',
    description: 'Let your EA know your availability and location',
  },
];

export default function MobileApp() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Executive Command Center{' '}
              <span className="text-gradient">in Your Pocket</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Purpose-built mobile experience for executives on the go
            </p>

            {/* Features List */}
            <div className="space-y-6">
              {mobileFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <feature.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Phone Frame */}
              <div className="relative bg-dark-card border-4 border-dark-border rounded-[3rem] p-4 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-10"></div>
                
                {/* Screen */}
                <div className="relative bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Status Bar */}
                  <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-dark-card to-transparent z-10 flex items-center justify-between px-8 pt-2">
                    <span className="text-xs text-gray-400">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-3 border border-gray-400 rounded-sm"></div>
                      <div className="w-1 h-2 bg-gray-400 rounded-sm"></div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="p-6 pt-16 space-y-4">
                    {/* Header */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-1">Approvals</h3>
                      <p className="text-sm text-gray-400">3 items pending</p>
                    </div>

                    {/* Approval Cards */}
                    {[1, 2, 3].map((item) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: item * 0.1 }}
                        className="bg-dark-card border border-dark-border rounded-xl p-4"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-sm font-semibold">Expense Report</p>
                            <p className="text-xs text-gray-400">$2,450.00</p>
                          </div>
                          <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">Urgent</span>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 py-2 bg-primary text-black text-xs font-semibold rounded-lg">
                            Approve
                          </button>
                          <button className="flex-1 py-2 border border-dark-border text-xs font-semibold rounded-lg">
                            Review
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom Navigation */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-dark-card border-t border-dark-border flex items-center justify-around px-8">
                    <div className="w-6 h-6 rounded-full bg-primary/20"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-700"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-700"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-700"></div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
