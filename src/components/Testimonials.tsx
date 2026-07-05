import ScrambleText from './ScrambleText';
import React from 'react';
import { Linkedin, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Product Lead at Flam',
    avatar: 'PS',
    relation: 'Managed Rama Shesha Sai directly',
    date: 'November 2024',
    text: "Rama Shesha Sai is one of the most proactive product interns I've worked with. He independently owned AR feature PRDs, brought clear user-research frameworks, and shipped deliverables on time without constant supervision. His ability to bridge technical and business thinking is rare for someone at his stage.",
    gradient: 'from-blue-500 to-purple-500',
    accentBg: 'from-blue-500/10 to-purple-500/5',
    accentBorder: 'border-blue-500/20',
    accentText: 'text-blue-400',
  },
  {
    name: 'Aditya Verma',
    role: 'Software Engineer, Bangalore',
    avatar: 'AV',
    relation: 'Collaborated with Rama Shesha Sai',
    date: 'March 2025',
    text: "We competed together at TechXcelerate, BITS Pilani. Rama Shesha Sai's contributions to our Cloudinary AI-based MERN stack project were exceptional. He debugged complex integration issues under pressure and kept the team laser-focused. No surprise we won — he was a big reason for that.",
    gradient: 'from-purple-500 to-pink-500',
    accentBg: 'from-purple-500/10 to-pink-500/5',
    accentBorder: 'border-purple-500/20',
    accentText: 'text-purple-400',
  },
  {
    name: 'Dr. Suresh Kumar R.',
    role: 'Associate Professor, SRM University-AP',
    avatar: 'SK',
    relation: 'Taught and mentored Rama Shesha Sai',
    date: 'January 2025',
    text: "Rama Shesha Sai consistently demonstrated intellectual curiosity well beyond the curriculum. His research on Federated Learning and MRI denoising showed an analytical maturity I rarely see in undergraduates. I wholeheartedly recommend him for any research or product-engineering role.",
    gradient: 'from-teal-500 to-cyan-500',
    accentBg: 'from-teal-500/10 to-cyan-500/5',
    accentBorder: 'border-teal-500/20',
    accentText: 'text-teal-400',
  },
  {
    name: 'Kiran Reddy',
    role: 'Senior Developer, Hyderabad',
    avatar: 'KR',
    relation: 'Senior colleague at SRM University-AP',
    date: 'October 2024',
    text: "I've seen Rama Shesha Sai grow from a curious fresher into someone who can architect, build, and ship full-stack applications independently. His code is clean, he asks the right questions, and he never stops improving. He'll be a genuine asset to any engineering team.",
    gradient: 'from-orange-500 to-amber-500',
    accentBg: 'from-orange-500/10 to-amber-500/5',
    accentBorder: 'border-orange-500/20',
    accentText: 'text-orange-400',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const cardItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const Testimonials = () => (
  <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-transparent relative overflow-hidden">
    <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 lg:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          <ScrambleText text="Testimonials" />
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
          What colleagues, mentors, and collaborators have to say.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-5 lg:gap-6"
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            variants={cardItem}
            className={`relative glass-dark rounded-2xl p-6 sm:p-7 border bg-gradient-to-br ${t.accentBg} ${t.accentBorder} hover:scale-[1.01] transition-transform duration-300 overflow-hidden`}
          >
            {/* Large decorative quote mark */}
            <Quote className="absolute top-4 right-4 w-10 h-10 text-white opacity-[0.05]" />

            {/* Left accent line */}
            <div className={`absolute left-0 top-0 h-full w-0.5 rounded-l-2xl bg-gradient-to-b ${t.gradient}`} />

            {/* Header row */}
            <div className="flex items-start gap-4 mb-5">
              <div className={`flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                {t.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="text-white font-semibold text-sm truncate">{t.name}</h4>
                  <Linkedin className={`w-3.5 h-3.5 flex-shrink-0 ${t.accentText}`} />
                </div>
                <p className="text-gray-400 text-xs truncate">{t.role}</p>
                <p className="text-gray-600 text-xs mt-0.5">{t.relation} · {t.date}</p>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed italic">
              "{t.text}"
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 text-center"
      >
        <a
          href="https://www.linkedin.com/in/ramasheshasai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600/20 hover:border-blue-500/40 transition-all font-semibold text-sm"
        >
          <Linkedin className="w-4 h-4" />
          View All Recommendations on LinkedIn
        </a>
      </motion.div>
    </div>
  </section>
);

export default Testimonials;
