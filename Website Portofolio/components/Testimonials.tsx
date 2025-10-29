import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Aria transformed our entire digital presence. Within 6 months, we went from invisible to industry leaders. The strategic thinking combined with flawless execution is unmatched.",
      author: 'Sarah Chen',
      role: 'CEO, TechVision AI',
      metric: '$2.5M ARR Generated'
    },
    {
      quote: "Working with Aria was a masterclass in performance marketing. Every campaign was data-backed, every decision strategic. Our ROAS improved 3x while scaling spend.",
      author: 'Michael Torres',
      role: 'CMO, Luxe Collective',
      metric: '180% Revenue Growth'
    },
    {
      quote: "The SEO strategy Aria built took us from page 4 to dominating page 1 for our most competitive keywords. Organic traffic increased 500% in 8 months.",
      author: 'Dr. Lisa Anderson',
      role: 'Founder, HealthFirst Clinic',
      metric: '500% Traffic Increase'
    },
    {
      quote: "Aria's growth marketing expertise was instrumental in our Series A success. The user acquisition strategies delivered 100K users while maintaining efficiency.",
      author: 'David Kim',
      role: 'Co-founder, Momentum Fintech',
      metric: '$5M Series A Raised'
    },
  ];

  return (
    <section id="clients" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-24"
          >
            <div className="text-sm tracking-widest text-black/50 mb-6">CLIENT TESTIMONIALS</div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight">
              What Clients
              <span className="block italic">Say About Working Together</span>
            </h2>
          </motion.div>

          {/* Main Testimonial */}
          <div className="relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-12"
              >
                {/* Quote */}
                <div className="relative">
                  <Quote className="h-16 w-16 text-black/10 absolute -top-8 -left-4" />
                  <p className="text-3xl md:text-4xl leading-relaxed tracking-tight pl-12">
                    {testimonials[activeIndex].quote}
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-end justify-between pt-8 border-t border-black/10">
                  <div>
                    <div className="text-2xl tracking-tight mb-2">
                      {testimonials[activeIndex].author}
                    </div>
                    <div className="text-black/50 tracking-wide">
                      {testimonials[activeIndex].role}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl tracking-tight">
                      {testimonials[activeIndex].metric}
                    </div>
                    <div className="text-sm text-black/50 tracking-wider">
                      KEY RESULT
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-20 flex items-center justify-between">
            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="relative"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <div className={`h-2 transition-all duration-300 ${
                    index === activeIndex ? 'w-12 bg-black' : 'w-2 bg-black/20'
                  }`} />
                </motion.button>
              ))}
            </div>

            {/* Counter */}
            <div className="text-sm tracking-widest text-black/50">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
              {' / '}
              {String(testimonials.length).padStart(2, '0')}
            </div>
          </div>

          {/* Client Logos Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 pt-32 border-t border-black/10"
          >
            <div className="text-sm tracking-widest text-black/50 mb-12 text-center">
              TRUSTED BY LEADING BRANDS
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
              {[
                'TechVision',
                'Luxe',
                'HealthFirst',
                'Momentum',
                'Visionary',
                'Apex',
                'Stellar',
                'Quantum'
              ].map((brand, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center text-2xl tracking-tight text-black/30 hover:text-black transition-colors cursor-pointer"
                >
                  {brand}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12 mt-20"
          >
            {[
              { number: '98%', label: 'Client Retention Rate' },
              { number: '4.9/5', label: 'Average Client Rating' },
              { number: '45+', label: 'Long-term Partnerships' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center border border-black/10 py-12"
              >
                <div className="text-5xl tracking-tighter mb-3">{stat.number}</div>
                <div className="text-sm tracking-wider text-black/50">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
