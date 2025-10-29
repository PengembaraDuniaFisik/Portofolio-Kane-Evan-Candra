import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-black text-white relative overflow-hidden">
      {/* Animated Lines */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-white/10" />

      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative group">
                <motion.div
                  className="absolute -inset-4 bg-white/5"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1761567194064-2fa562782b3e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685"
                  alt="Kane Evan Candra"
                  className="relative z-10 w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover grayscale"
                />
                <motion.div
                  className="absolute bottom-0 right-0 bg-white text-black px-6 md:px-8 py-4 md:py-6"
                  initial={{ opacity: 0, x: 20, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-xs md:text-sm tracking-widest mb-1">BASED IN</div>
                  <div className="text-xl md:text-2xl tracking-tight">Jakarta, ID</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 md:space-y-8 order-1 lg:order-2"
            >
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-sm tracking-widest text-white/50 mb-4 md:mb-6"
                >
                  ABOUT ME
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-tight mb-6 md:mb-8"
                >
                  Turning Data Into
                  <span className="block italic">Meaningful Stories</span>
                </motion.h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-4 md:space-y-6 text-base md:text-lg text-white/70 leading-relaxed"
              >
                <p>
                  I am a highly driven Management Business student and emerging professional who excels at the intersection of leadership, technology, and measurable business growth.
                </p>
                <p>
                  For the past two years, I've transformed academic learning into real world impact from leading sales teams and boosting monthly revenue by 20% at a book store to securing Rp 50M million in sponsorships for a major organizational project.
                </p>
                <p>
                  My background is a unique mix of business acumen (strong 3.80 GPA), technical proficiency (C++, Python, Adobe Suite), and organizational leadership (managing teams up to 20 people). This allows me to not only design the strategy but also understand the mechanics of execution, whether it's managing 1,500+ inventories, delivering 164 programming sessions, or coordinating a high-stakes book publication.
                </p>
                <p>
                  I am passionate about collaboration, integrity, and leveraging digital technology to drive innovation and measurable results. I'm not just focused on learning, I'm focused on achieving.
                </p>
              </motion.div>

              {/* Skills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="pt-6 md:pt-8 space-y-4 md:space-y-6"
              >
                {[
                  { skill: 'Strategic Planning', level: 95 },
                  { skill: 'Performance Marketing', level: 92 },
                  { skill: 'Content Strategy', level: 88 },
                  { skill: 'Data Analytics', level: 90 },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2 md:mb-3 text-sm tracking-wider">
                      <span>{item.skill}</span>
                      <span className="text-white/40">{item.level}%</span>
                    </div>
                    <div className="h-px bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.4 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-white"
                      />
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="pt-6 md:pt-8 border-l-2 border-white/20 pl-6 md:pl-8"
              >
                <p className="text-lg md:text-xl italic text-white/80 mb-3 md:mb-4">
                  "Marketing is no longer about the stuff you make, but about the stories you tell."
                </p>
                <p className="text-xs md:text-sm tracking-wider text-white/50">— My Guiding Philosophy</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
