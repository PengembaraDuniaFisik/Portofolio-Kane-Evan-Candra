import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Tools() {
  const tools = [
    {
      name: 'Adobe Photoshop',
      category: 'Design',
      imageUrl: 'https://images.unsplash.com/photo-1761642659046-9930085123c7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Adobe Illustrator',
      category: 'Design',
      imageUrl: 'https://images.unsplash.com/photo-1761643076912-9ab79ec2fc83?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Adobe Premiere Pro',
      category: 'Video',
      imageUrl: 'https://images.unsplash.com/photo-1761643076875-7c192fd0e6cf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Adobe After Effects',
      category: 'Video',
      imageUrl: 'https://images.unsplash.com/photo-1761643076862-7ee3d27f2f46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Power BI',
      category: 'Analytics',
      imageUrl: 'https://images.unsplash.com/photo-1761642658882-1ef4b587441b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'SPSS',
      category: 'Analytics',
      imageUrl: 'https://images.unsplash.com/photo-1761642658889-366b52807d2b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'SEM-PLS',
      category: 'Analytics',
      imageUrl: 'https://images.unsplash.com/photo-1761642658900-6555ec7057da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Notion',
      category: 'Productivity',
      imageUrl: 'https://images.unsplash.com/photo-1761642658879-d299a9f55367?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
    {
      name: 'Meta Ads',
      category: 'Advertising',
      imageUrl: 'https://images.unsplash.com/photo-1761642658886-9770eb33dc47?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880'
    },
  ];

  const categories = ['All', 'Design', 'Video', 'Analytics', 'Productivity', 'Advertising'];

  return (
    <section id="tools" className="py-32 bg-white relative overflow-hidden">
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
            <div className="text-sm tracking-widest text-black/50 mb-6">TECH STACK</div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight max-w-4xl">
              Tools I Master
              <span className="block italic">For Maximum Impact</span>
            </h2>
            <p className="text-xl text-black/60 mt-6 max-w-2xl">
              Leveraging industry-leading software to create, analyze, and optimize campaigns that deliver measurable results.
            </p>
          </motion.div>

          {/* Tools Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative bg-white border border-black/10 p-8 aspect-square flex flex-col items-center justify-center cursor-pointer overflow-hidden hover:border-black/30 transition-all duration-300">
                  {/* Background on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-black"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.03 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Logo */}
                  <motion.div
                    className="w-24 h-24 mb-6 relative z-10"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ImageWithFallback
                      src={tool.imageUrl}
                      alt={`${tool.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {/* Tool Name */}
                  <div className="text-center relative z-10">
                    <h3 className="tracking-tight mb-2">{tool.name}</h3>
                    <div className="text-xs tracking-widest text-black/40 group-hover:text-black/60 transition-colors">
                      {tool.category}
                    </div>
                  </div>

                  {/* Hover Indicator */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-black"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <div className="inline-block border border-black/10 px-12 py-8">
              <p className="text-lg text-black/60 mb-4">
                Always learning, always evolving. These tools are my foundation,<br/>
                but I'm constantly exploring new technologies to stay ahead.
              </p>
              <div className="text-sm tracking-widest text-black/40">
                CONTINUOUS INNOVATION
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
