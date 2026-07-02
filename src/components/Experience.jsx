import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    type: 'work',
    role: 'Software Engineer',
    company: 'Sarah Technologies',
    location: 'Dehradun, Uttarakhand, India · On-site',
    period: 'Jan 2026',
    description: 'Joined as a Software Developer Intern for 5 months and transitioned to a full-time Software Developer. Contributing to the development of scalable full-stack web applications using React.js, Redux Toolkit, Fastify, Node.js, SQL Server, Firebase, and Git while building secure, responsive, and production-ready software.',
    tech: ['React.js', 'Redux Toolkit', 'Fastify', 'Node.js', 'SQL Server', 'Firebase', 'Git'],
    color: 'from-purple-500 to-violet-600',
    icon: '💼',
  },
  {
    type: 'work',
    role: 'Software Developer Intern',
    company: 'Internship Journey',
    location: 'Practical Learning & Project Work',
    period: 'During Internship',
    description: 'During my internship, I built projects such as an Expense Tracker, an OLX-style rental application, and responsive clone websites for practice. I learned backend development and SQL for database management, and in between my internship journey I also worked on a real-world project by building the full UI using React.js and Tailwind CSS.',
    tech: ['Expense Tracker', 'OLX-style Rental App', 'Responsive Clones', 'Backend', 'SQL', 'React.js', 'Tailwind CSS'],
    color: 'from-purple-500 to-violet-600',
    icon: '💼',
  },
  {
    type: 'work',
    role: 'Software Developer Intern',
    company: 'Sarah Technologies',
    location: 'Dehradun, IN',
    period: 'Jan 2026 – May 2026',
    description: 'Supported the development of full-stack web features and contributed to secure, responsive software delivery by working with APIs, backend logic, and database-driven workflows.',
    tech: ['Full Stack Development', 'Fastify', 'Node.js', 'SQL Server', 'Firebase', 'Git'],
    color: 'from-cyan-500 to-blue-600',
    icon: '🚀',
  },
  {
    type: 'education',
    role: 'B.Tech — Information Technology',
    company: 'DIT University, Dehradun',
    location: 'Dehradun, Uttarakhand',
    period: '2022 – 2026',
    description: 'Pursuing B.Tech in Information Technology with a focus on software engineering, full-stack development, data structures, and practical problem solving.',
    tech: ['DSA', 'DBMS', 'OS', 'Networks'],
    color: 'from-emerald-500 to-teal-600',
    icon: '🎓',
  },
  {
    type: 'education',
    role: 'Higher Secondary (+2) — Science',
    company: 'Model Multiple College',
    location: 'Nepal',
    period: '2020 – 2022',
    description: 'Completed +2 in Science with Mathematics and developed a strong foundation for engineering studies and programming.',
    tech: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    color: 'from-pink-500 to-rose-600',
    icon: '📚',
  },
]

export default function Experience() {
  const [ref, inView] = useInView(0.1)
  const [activeTab, setActiveTab] = useState('work')

  const visibleExperiences = experiences.filter((experience) => experience.type === activeTab)

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-code text-emerald-400 text-sm mb-3 tracking-widest uppercase">My journey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Experience &{' '}
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Toggle tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-3 mb-12"
        >
          <div className="glass rounded-2xl p-1 flex gap-1">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'work'
                  ? 'bg-linear-to-r from-purple-600 to-cyan-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase size={16} /> Work
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'education'
                  ? 'bg-linear-to-r from-purple-600 to-cyan-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap size={16} /> Education
            </button>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-purple-500/50 via-cyan-500/30 to-transparent hidden md:block" />

          <div className="space-y-8">
            {visibleExperiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className="flex-1 glass rounded-3xl p-6 group hover:border-purple-500/30 hover:-translate-y-1 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-linear-to-br ${exp.color} flex items-center justify-center text-2xl shrink-0 shadow-lg`}>
                      {exp.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-lg leading-tight group-hover:text-purple-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-purple-400 font-semibold text-sm">{exp.company}</p>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-3 text-xs text-slate-500 font-code">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-purple-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className={`px-2.5 py-1 bg-linear-to-r ${exp.color} bg-opacity-10 rounded-full text-xs font-semibold text-white/70`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Center dot (desktop) */}
                <div className="hidden md:flex items-start justify-center pt-6 w-12 shrink-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.15 + 0.3 }}
                    className={`w-4 h-4 rounded-full bg-linear-to-br ${exp.color} shadow-lg`}
                  />
                </div>

                {/* Empty side spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
