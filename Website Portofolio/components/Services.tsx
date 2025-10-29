import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const services = [
    {
      number: '01',
      title: 'Brand Strategy & Positioning',
      description: 'Building distinctive brand identities that cut through market noise. From messaging architecture to visual systems, I create brands that people remember and choose.',
      capabilities: ['Brand Audit', 'Market Research', 'Positioning Strategy', 'Messaging Framework']
    },
    {
      number: '02',
      title: 'Performance Marketing',
      description: 'Growth-focused campaigns that maximize ROI. Every dollar tracked, every conversion optimized, every opportunity seized through data-driven execution.',
      capabilities: ['Paid Search (SEM)', 'Paid Social', 'Programmatic Display', 'Conversion Optimization']
    },
    {
      number: '03',
      title: 'Content & SEO Strategy',
      description: 'Content that ranks, converts, and builds authority. Strategic content planning backed by keyword research and search intent analysis.',
      capabilities: ['SEO Strategy', 'Content Planning', 'Technical SEO', 'Link Building']
    },
    {
      number: '04',
      title: 'Social Media Excellence',
      description: 'Building communities, not just follower counts. Authentic social strategies that drive engagement, loyalty, and measurable business outcomes.',
      capabilities: ['Strategy Development', 'Content Creation', 'Community Management', 'Influencer Partnerships']
    },
    {
      number: '05',
      title: 'Marketing Analytics',
      description: 'Transforming data into actionable insights. Custom dashboards, attribution modeling, and performance tracking that inform smarter decisions.',
      capabilities: ['GA4 Implementation', 'Custom Dashboards', 'Attribution Modeling', 'Performance Reporting']
    },
    {
      number: '06',
      title: 'Growth Consulting',
      description: 'Strategic guidance for scaling businesses. From market entry strategies to growth frameworks, I help companies navigate complex growth challenges.',
      capabilities: ['Growth Audits', 'Strategic Planning', 'Team Training', 'Process Optimization']
    },
  ];

  return (
    <section id="expertise" ref={containerRef} className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-24"
          >
            <div className="text-sm tracking-widest text-black/50 mb-6">EXPERTISE</div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight max-w-4xl">
              Services Designed for
              <span className="block italic">Maximum Impact</span>
            </h2>
          </motion.div>

          {/* Services List */}
          <div className="space-y-0">
            {services.map((service, index) => (
              <ServiceItem key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceItem({ service, index }: { service: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="border-t border-black/10 py-12 cursor-pointer group"
    >
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Number */}
        <motion.div
          className="lg:col-span-1 text-sm tracking-widest text-black/30 group-hover:text-black transition-colors"
        >
          {service.number}
        </motion.div>

        {/* Title */}
        <div className="lg:col-span-5">
          <motion.h3
            className="text-3xl md:text-4xl tracking-tight leading-tight"
            animate={{ x: isHovered ? 20 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {service.title}
          </motion.h3>
        </div>

        {/* Content */}
        <div className="lg:col-span-6 space-y-6">
          <motion.p
            initial={{ opacity: 0.6 }}
            animate={{ opacity: isHovered ? 1 : 0.6 }}
            transition={{ duration: 0.3 }}
            className="text-lg leading-relaxed"
          >
            {service.description}
          </motion.p>

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: isHovered ? 'auto' : 0,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-3 pt-2">
              {service.capabilities.map((cap: string, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-2 text-sm"
                >
                  <div className="w-1 h-1 bg-black rounded-full" />
                  <span>{cap}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hover Line */}
      <motion.div
        className="h-px bg-black mt-6"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: 'left' }}
      />
    </motion.div>
  );
}

// Add useState import
import { useState } from 'react';
