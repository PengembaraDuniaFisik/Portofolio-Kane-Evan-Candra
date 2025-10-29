import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Portfolio() {
  const containerRef = useRef(null);

  const projects = [
    {
      year: '2025',
      client: 'Livres',
      title: 'Manager Bookstore',
      description: 'Led a 4-person sales team, achieving a 20% increase in monthly revenue. Streamlined operations by managing 1,500+ book inventories using the OlseraPOS system and built strategic partnerships with 10+ publishers to secure new releases.',
      results: ['Rp10M+ Monthly Rev.', '1500+ Book Inventory', '20% Sales Growth'],
      image: 'https://images.unsplash.com/photo-1761624647245-22e4ddc37d89?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685',
      tags: ['Strategy', 'Performance', 'Content']
    },
    {
      year: '2024',
      client: 'Point Coffee',
      title: 'Marketing Researcher',
      description: 'Conducted in-depth qualitative market research (utilizing Self-Determination Theory and Big Five Personality) to analyze consumer motivation, perception, and pricing tolerance towards Point Coffee products. Successfully identified a critical Action Gap high brand awareness vs. low trial rate and delivered strategic recommendations to align pricing strategies with actual consumer behavior.',
      results: ['Identified Action Gap', 'Intrinsic Motivation Driver', 'IDR 15K–25K Price Sweet Spot'],
      image: 'https://images.unsplash.com/photo-1761640247697-ea3fa5ba550c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176',
      tags: ['Market Analysis', 'Marketing Strategy', 'Consumer Behavior']
    },
    {
      year: '2024',
      client: 'Maxim',
      title: 'E-Service Strategy Consultant.',
      description: 'Conducted a quantitative market survey (Cross-Sectional Design) to analyze factors influencing Behavioral Intention in MAXIM users (Gen Z, 17-26 Y.O.). Employed Multiple Linear Regression and SPSS analysis to test the impact of E-Service Quality, Trust, and Perceived Value on user continuity. Provided strategic recommendations to mitigate app complaints and bolster user trust',
      results: ['59.1% Model Strength', 'E-Service Quality Gap Confirmed', 'Delivered Actionable, Data Backed Insights'],
      image: 'https://images.unsplash.com/photo-1761640932618-fa1fbfe1d3d0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176',
      tags: ['SEO', 'Content', 'Healthcare']
    },
    {
      year: '2024',
      client: 'Evercoss',
      title: 'Marketing Strategy',
      description: 'Developed and executed a localized Go-to-Market strategy for Evercoss, focusing on the affordable smartphone segment in Indonesia underserved regions. Successfully repositioned the brand by emphasizing product durability and high battery capacity to directly solve challenges in areas with limited infrastructure. Strategically shifted geographical focus from major cities (Jakarta, Surabaya) to high-potential smaller regions (Dompu, Bima, Kupang, Belu, Sekadau).',
      results: ['12K Units GTM', '10K Digital Reach', '75% Sales KPI Success'],
      image: 'https://images.unsplash.com/photo-1761616679635-5cd5a9ab264a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176',
      tags: ['Growth', 'PPC', 'Analytics']
    },
  ];

  return (
    <section id="work" ref={containerRef} className="py-32 bg-black text-white relative overflow-hidden">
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
            <div className="text-sm tracking-widest text-white/50 mb-6">SELECTED WORK</div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight">
              Projects That
              <span className="block italic">Moved the Needle</span>
            </h2>
          </motion.div>

          {/* Projects */}
          <div className="space-y-32">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-12 mt-32 pt-32 border-t border-white/10"
          >
            {[
              { number: '7+', label: 'Projects Delivered' },
              { number: 'Rp10M+', label: 'Revenue Generated' },
              { number: '5+', label: 'Brands Worked With' },
              { number: '1', label: 'Industry Awards' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-l border-white/20 pl-6"
              >
                <div className="text-4xl md:text-5xl tracking-tighter mb-2">{stat.number}</div>
                <div className="text-sm tracking-wider text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          className="relative overflow-hidden order-2 lg:order-1"
          style={{ y: index % 2 === 0 ? y : -y }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale"
              style={{ scale: imageScale }}
            />
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isHovered ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {/* Hover Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/80 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: isHovered ? 1 : 0.8,
                opacity: isHovered ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 border border-white rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowUpRight className="h-6 w-6" />
              </div>
              <div className="text-sm tracking-widest">VIEW CASE STUDY</div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="flex items-center gap-4">
            <div className="text-sm tracking-widest text-white/50">{project.year}</div>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div>
            <motion.div
              className="text-sm tracking-widest text-white/50 mb-4"
            >
              {project.client}
            </motion.div>
            <motion.h3
              className="text-4xl md:text-5xl tracking-tight leading-tight mb-6"
              animate={{ x: isHovered ? 10 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {project.title}
            </motion.h3>
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              {project.description}
            </p>
          </div>

          {/* Results */}
          <div className="grid grid-cols-3 gap-4">
            {project.results.map((result: string, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 px-4 py-3 text-center"
              >
                <div className="text-xl tracking-tight">{result}</div>
              </motion.div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4">
            {project.tags.map((tag: string, idx: number) => (
              <div
                key={idx}
                className="px-4 py-2 border border-white/20 text-xs tracking-widest"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
