import { Mail, Linkedin, Youtube, Instagram, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  const contactMethods = [
    {
      label: 'Email',
      value: 'kaneevancandra@mail.com',
      link: 'mailto:kaneevancandra@mail.com',
      description: 'For project inquiries'
    },
    {
      label: 'Phone',
      value: '+62 813 9022 9321',
      link: 'https://wa.me/081390229321',
      description: 'Mon-Sat, 9AM-6PM WIB'
    },
    {
      label: 'Location',
      value: 'Jakarta, Indonesia',
      link: null,
      description: 'Available for remote work'
    },
  ];

  const socialLinks = [
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      link: 'https://www.linkedin.com/in/kane-evan-candra/',
      username: 'Kane Evan Candra'
    },
    { 
      icon: Youtube, 
      label: 'YouTube', 
      link: 'https://www.youtube.com/@KaneCandra',
      username: '@KaneCandra'
    },
    { 
      icon: Instagram, 
      label: 'Instagram', 
      link: 'https://instagram.com/kanecandraa',
      username: '@kanecandraa'
    },
  ];

  return (
    <section id="contact" className="py-32 bg-black text-white relative overflow-hidden">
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
            <div className="text-sm tracking-widest text-white/50 mb-6">GET IN TOUCH</div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight">
              Let's Create
              <span className="block italic">Something Remarkable</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20">
            {/* Left - Contact Info */}
            <div className="space-y-16">
              {/* Contact Methods */}
              <div className="space-y-8">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-l border-white/20 pl-6 group"
                  >
                    <div className="text-sm tracking-widest text-white/50 mb-3">
                      {method.label}
                    </div>
                    {method.link ? (
                      <a
                        href={method.link}
                        className="block text-2xl tracking-tight mb-2 hover:translate-x-2 transition-transform duration-300"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <div className="text-2xl tracking-tight mb-2">
                        {method.value}
                      </div>
                    )}
                    <div className="text-sm text-white/40">
                      {method.description}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="pt-8 border-t border-white/10"
              >
                <div className="text-sm tracking-widest text-white/50 mb-8">
                  CONNECT ON SOCIAL
                </div>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 10 }}
                        className="flex items-center justify-between py-4 border-b border-white/10 group"
                      >
                        <div className="flex items-center gap-4">
                          <Icon className="h-5 w-5" />
                          <div>
                            <div className="tracking-tight mb-1">{social.label}</div>
                            <div className="text-sm text-white/50">{social.username}</div>
                          </div>
                        </div>
                        <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right - CTA & Availability */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              {/* Availability */}
              <div className="bg-white/5 border border-white/10 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="w-3 h-3 bg-green-500 rounded-full"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div className="text-sm tracking-widest">CURRENTLY AVAILABLE</div>
                </div>
                <p className="text-lg text-white/70 leading-relaxed">
                  Accepting new projects. Whether you're a startup looking to scale or an enterprise seeking strategic guidance, let's discuss how we can work together.
                </p>
              </div>

              {/* What to Expect */}
              <div>
                <div className="text-sm tracking-widest text-white/50 mb-6">
                  WHAT TO EXPECT
                </div>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Data-Driven Strategy Proposal', desc: 'Delivering a strategic proposal, timeline, and technical roadmap. Decisions are validated using SPSS, SEM-PLS, and Data Analyst skills.' },
                    { step: '02', title: 'Execution & Hands-On Management', desc: 'Hands-on project implementation driven by proven Leadership and Teamwork skills. Includes technical support (Python/C++) and creative assets (Adobe Suite) if required.' },
                    { step: '03', title: 'Measurable Result & Review', desc: 'Focus on achieving quantifiable outcomes (e.g., increased revenue, high comprehension rates). Providing clear reports and professional Presentations6.' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="text-sm tracking-widest text-white/30 mt-1">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <div className="text-lg tracking-tight mb-1">{item.title}</div>
                        <div className="text-sm text-white/50">{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <motion.a
                href="mailto:kaneevancandra@gmail.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full"
              >
                <div className="relative overflow-hidden group cursor-pointer">
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="relative z-10 flex items-center justify-between px-8 py-6 border border-white/20 group-hover:border-white transition-colors">
                    <span className="text-xl tracking-tight group-hover:text-black transition-colors">
                      Start a Project
                    </span>
                    <Mail className="h-6 w-6 group-hover:text-black transition-colors" />
                  </div>
                </div>
              </motion.a>

              {/* Note */}
              <p className="text-sm text-white/50 leading-relaxed">
                Typical response time: within 24 hours. All inquiries are treated with confidentiality.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
