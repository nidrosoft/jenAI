'use client';

import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi2';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    title: 'CEO',
    company: 'TechVentures Inc.',
    image: '👩‍💼',
    quote: 'JeniferAI has transformed how our executive team operates. We\'ve gained back 15+ hours per week and our EA team is more empowered than ever.',
    metrics: '15+ hours saved weekly',
  },
  {
    name: 'Michael Chen',
    title: 'Chief of Staff',
    company: 'Global Dynamics',
    image: '👨‍💼',
    quote: 'The institutional knowledge capture alone has saved us months of onboarding time. This platform is a game-changer for executive operations.',
    metrics: '3 months onboarding time saved',
  },
  {
    name: 'Jennifer Rodriguez',
    title: 'Executive Assistant',
    company: 'Innovation Labs',
    image: '👩‍💻',
    quote: 'I\'ve gone from drowning in administrative tasks to being a true strategic partner. JeniferAI has elevated my entire career trajectory.',
    metrics: '40% reduction in manual tasks',
  },
];

export default function SocialProof() {
  return (
    <section className="section-padding bg-dark-lighter relative overflow-hidden">
      {/* Background Elements */}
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
            Trusted by <span className="text-gradient">Executive Teams</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join forward-thinking leaders who are transforming their operations
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} size={20} className="text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Metrics Badge */}
                <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-sm text-primary font-medium mb-6">
                  {testimonial.metrics}
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-dark-border">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">
                      {testimonial.title}, {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
