import React from 'react';
import { User, Briefcase, FolderOpen, Wrench, FlaskConical, GraduationCap, Mail, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const sections = [
  {
    id: 'about',
    title: 'About',
    description: 'Who I am, my story & tech stack',
    icon: User,
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'from-blue-500/10 to-cyan-400/5',
    border: 'border-blue-500/20',
    shadow: 'hover:shadow-blue-500/20',
  },
  {
    id: 'experience',
    title: 'Experience',
    description: 'Internships, roles & professional work',
    icon: Briefcase,
    gradient: 'from-emerald-500 to-teal-400',
    bg: 'from-emerald-500/10 to-teal-400/5',
    border: 'border-emerald-500/20',
    shadow: 'hover:shadow-emerald-500/20',
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Full-stack apps, tools & system designs',
    icon: FolderOpen,
    gradient: 'from-purple-500 to-violet-400',
    bg: 'from-purple-500/10 to-violet-400/5',
    border: 'border-purple-500/20',
    shadow: 'hover:shadow-purple-500/20',
  },
  {
    id: 'skills',
    title: 'Skills',
    description: 'Languages, frameworks & certifications',
    icon: Wrench,
    gradient: 'from-amber-500 to-orange-400',
    bg: 'from-amber-500/10 to-orange-400/5',
    border: 'border-amber-500/20',
    shadow: 'hover:shadow-amber-500/20',
  },
  {
    id: 'research',
    title: 'Research',
    description: 'Published papers & academic work',
    icon: FlaskConical,
    gradient: 'from-cyan-500 to-sky-400',
    bg: 'from-cyan-500/10 to-sky-400/5',
    border: 'border-cyan-500/20',
    shadow: 'hover:shadow-cyan-500/20',
  },
  {
    id: 'education',
    title: 'Education',
    description: 'SRM University-AP · CGPA 9.16',
    icon: GraduationCap,
    gradient: 'from-indigo-500 to-blue-400',
    bg: 'from-indigo-500/10 to-blue-400/5',
    border: 'border-indigo-500/20',
    shadow: 'hover:shadow-indigo-500/20',
  },
  {
    id: 'contact',
    title: 'Contact',
    description: "Let's build something together",
    icon: Mail,
    gradient: 'from-pink-500 to-rose-400',
    bg: 'from-pink-500/10 to-rose-400/5',
    border: 'border-pink-500/20',
    shadow: 'hover:shadow-pink-500/20',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 32, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const SectionHub = ({ onSelect }: { onSelect: (id: string) => void }) => (
  <section className="py-12 sm:py-16 lg:py-20 bg-transparent">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center text-gray-600 text-xs tracking-[0.25em] uppercase mb-10"
      >
        Explore my portfolio
      </motion.p>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <motion.button
              key={s.id}
              variants={cardVariant}
              onClick={() => onSelect(s.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`group relative glass-dark rounded-2xl p-5 sm:p-6 border ${s.border} bg-gradient-to-br ${s.bg} text-left hover:shadow-xl ${s.shadow} transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.gradient} opacity-[0.07] rounded-bl-full pointer-events-none`} />

              <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${s.gradient} mb-4 shadow-lg`}>
                <Icon className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-white font-semibold text-sm sm:text-base mb-1 leading-snug">{s.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{s.description}</p>

              <div className="mt-3 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className={`bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent`}>Open</span>
                <ChevronRight className="w-3 h-3 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  </section>
);

export default SectionHub;
