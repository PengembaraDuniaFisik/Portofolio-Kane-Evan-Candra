import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-black relative overflow-hidden">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid lg:grid-cols-2 gap-16 pb-16 border-b border-black/10">
            {/* Left - Branding */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-4xl tracking-tighter mb-4">Kane Evan Candra</h3>
                <p className="text-lg text-black/60 leading-relaxed max-w-md">
                  Digital Marketing Strategist crafting data-driven campaigns that transform brands into market leaders.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: '2+', label: 'Years' },
                  { number: '7+', label: 'Projects' },
                  { number: 'Rp10+M', label: 'Revenue Generated' },
                ].map((stat, index) => (
                  <div key={index} className="border-l border-black/20 pl-4">
                    <div className="text-2xl tracking-tight mb-1">{stat.number}</div>
                    <div className="text-xs tracking-wider text-black/50">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 gap-12"
            >
              {/* Navigation */}
              <div>
                <div className="text-sm tracking-widest text-black/50 mb-6">NAVIGATION</div>
                <nav className="space-y-4">
                  {['About', 'Expertise', 'Work', 'Tools', 'Contact'].map((item, index) => (
                    <motion.a
                      key={index}
                      href={`#${item.toLowerCase()}`}
                      whileHover={{ x: 5 }}
                      className="block text-lg tracking-tight hover:text-black/60 transition-colors"
                    >
                      {item}
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Contact */}
              <div>
                <div className="text-sm tracking-widest text-black/50 mb-6">CONTACT</div>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-black/50 mb-1">Email</div>
                    <a
                      href="mailto:kaneevancandra@gmail.com"
                      className="block hover:text-black/60 transition-colors"
                    >
                      kaneevancandra@gmail.com
                    </a>
                  </div>
                  <div>
                    <div className="text-sm text-black/50 mb-1">Phone</div>
                    <a
                      href="tel:+6281234567890"
                      className="block hover:text-black/60 transition-colors"
                    >
                      +62 813 9022 9321
                    </a>
                  </div>
                  <div>
                    <div className="text-sm text-black/50 mb-1">Location</div>
                    <div>Jakarta, Indonesia</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-black/50"
            >
              © {currentYear} Kane Evan Candra. All rights reserved.
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex gap-8"
            >
              {[
                { label: 'LinkedIn', link: 'https://www.linkedin.com/in/kane-evan-candra/' },
                { label: 'YouTube', link: 'https://youtube.com/@kanecandra' },
                { label: 'Instagram', link: 'https://instagram.com/kanecandraa' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="text-sm tracking-wider text-black/50 hover:text-black transition-colors"
                >
                  {social.label}
                </motion.a>
              ))}
            </motion.div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="group flex items-center gap-2 text-sm tracking-wider"
            >
              <span className="text-black/50 group-hover:text-black transition-colors">
                BACK TO TOP
              </span>
              <div className="w-10 h-10 border border-black/20 group-hover:border-black flex items-center justify-center transition-colors">
                <ArrowUp className="h-4 w-4" />
              </div>
            </motion.button>
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12 pt-12 border-t border-black/10"
          >
            <p className="text-xs tracking-widest text-black/30">
              CRAFTED WITH PRECISION & PASSION
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
