import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ExternalLink, Star, GitFork } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'Mobile']

const projects = [
  {
    title: 'Rental App Like OLX',
    description: 'A rental-style marketplace inspired by OLX, designed for browsing, listing, and managing rental properties with a clean and responsive interface.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'SQL Server'],
    category: 'Full Stack',
    gradient: 'from-purple-600 to-violet-800',
    emoji: '🏠',
    stars: 48,
    forks: 12,
    live: '#',
    repo: '#',
    featured: true,
  },
  {
    title: 'Expense Tracker',
    description: 'An expense tracking app that helps users monitor daily spending, organize entries, and understand where their money goes.',
    tags: ['React.js', 'Redux Toolkit', 'Node.js', 'SQL Server'],
    category: 'Full Stack',
    gradient: 'from-cyan-600 to-blue-800',
    emoji: '💰',
    stars: 35,
    forks: 8,
    live: '#',
    repo: '#',
    featured: true,
  },
  {
    title: 'Todo App',
    description: 'A better-functionality todo app with task organization, status tracking, and a simple workflow for staying productive.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Local Storage'],
    category: 'Frontend',
    gradient: 'from-pink-600 to-rose-800',
    emoji: '✅',
    stars: 22,
    forks: 5,
    live: '#',
    repo: '#',
    featured: false,
  },
  {
    title: 'Clone Website Practice',
    description: 'A beginner clone website project built during my internship to understand layout building, responsiveness, and practical UI implementation using React.js and Tailwind CSS.',
    tags: ['React.js', 'Tailwind CSS', 'Responsive Design', 'Practice'],
    category: 'Frontend',
    gradient: 'from-emerald-600 to-teal-800',
    emoji: '🧩',
    stars: 16,
    forks: 4,
    live: '#',
    repo: '#',
    featured: false,
  },
]

export default function Projects() {
  const [ref, inView] = useInView(0.1)
  const [activeFilter, setActiveFilter] = useState('All')
  const [hovered, setHovered] = useState(null)

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-code text-purple-400 text-sm mb-3 tracking-widest uppercase">Things I've built</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-linear-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/25'
                  : 'glass text-slate-400 hover:text-white hover:border-purple-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onHoverStart={() => setHovered(project.title)}
                onHoverEnd={() => setHovered(null)}
                className="group glass rounded-3xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10"
              >
                {/* Card top gradient */}
                <div className={`h-44 bg-linear-to-br ${project.gradient} relative flex items-center justify-center overflow-hidden`}>
                  <span className="text-6xl transform group-hover:scale-110 transition-transform duration-500 select-none">
                    {project.emoji}
                  </span>
                  {project.featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/40 backdrop-blur-sm rounded-full text-xs font-semibold text-yellow-300 border border-yellow-400/30">
                      ⭐ Featured
                    </span>
                  )}
                  {/* Overlay on hover */}
                  <motion.div
                    animate={{ opacity: hovered === project.title ? 1 : 0 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
                  >
                    <a href={project.live} target="_blank" rel="noreferrer"
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                    <a href={project.repo} target="_blank" rel="noreferrer"
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                      <FaGithub size={16} />
                    </a>
                  </motion.div>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 text-slate-500 text-xs font-code">
                      <span className="flex items-center gap-1"><Star size={12} />{project.stars}</span>
                      <span className="flex items-center gap-1"><GitFork size={12} />{project.forks}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-white/5 rounded-full text-xs font-semibold text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-slate-300 hover:text-white hover:border-purple-500/40 transition-all font-semibold"
          >
            <FaGithub size={18} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
