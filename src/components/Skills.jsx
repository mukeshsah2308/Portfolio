import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillCategories = [
  {
    category: 'Frontend',
    color: 'from-purple-500 to-violet-600',
    glow: 'rgba(168,85,247,0.3)',
    skills: [
      { name: 'React.js', level: 90, icon: '⚛️' },
      { name: 'JavaScript (ES6+)', level: 92, icon: '🟡' },
      { name: 'Redux Toolkit', level: 82, icon: '🔷' },
      { name: 'Responsive Web Design', level: 90, icon: '🎨' },
      { name: 'UI Implementation', level: 88, icon: '✨' },
    ],
  },
  {
    category: 'Backend',
    color: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6,182,212,0.3)',
    skills: [
      { name: 'Node.js', level: 88, icon: '🟢' },
      { name: 'Fastify', level: 84, icon: '⚡' },
      { name: 'REST APIs', level: 90, icon: '🔗' },
      { name: 'JWT Authentication', level: 85, icon: '🔒' },
      { name: 'Firebase', level: 78, icon: '🔥' },
    ],
  },
  {
    category: 'DevOps & Tools',
    color: 'from-emerald-500 to-teal-600',
    glow: 'rgba(16,185,129,0.3)',
    skills: [
      { name: 'Git & GitHub', level: 90, icon: '🐙' },
      { name: 'SQL Server', level: 84, icon: '🗄️' },
      { name: 'Debugging', level: 86, icon: '🛠️' },
      { name: 'Backend Architecture', level: 78, icon: '🏗️' },
      { name: 'System Design Basics', level: 72, icon: '📐' },
    ],
  },
]

const techIcons = [
  { name: 'React', emoji: '⚛️' },
  { name: 'Node.js', emoji: '🟢' },
  { name: 'Fastify', emoji: '⚡' },
  { name: 'JavaScript', emoji: '🟡' },
  { name: 'Redux Toolkit', emoji: '🔷' },
  { name: 'SQL Server', emoji: '🗄️' },
  { name: 'Firebase', emoji: '🔥' },
  { name: 'REST APIs', emoji: '🔗' },
  { name: 'JWT', emoji: '🔒' },
  { name: 'Responsive UI', emoji: '🎨' },
  { name: 'Git', emoji: '🐙' },
  { name: 'Debugging', emoji: '🛠️' },
]

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-code text-cyan-400 text-sm mb-3 tracking-widest uppercase">What I work with</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Skill Category Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.15 }}
              className="glass rounded-3xl p-6 group hover:border-white/15 transition-all duration-300"
              style={{ '--glow': cat.glow }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {ci === 0 ? '🖥' : ci === 1 ? '⚙️' : '🔧'}
                </div>
                <h3 className="text-lg font-bold text-white">{cat.category}</h3>
              </div>

              {/* Skills with bars */}
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: ci * 0.15 + si * 0.08 }}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
                        <span className="text-base">{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="font-code text-xs text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.2, delay: ci * 0.15 + si * 0.1 + 0.3, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Icons Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative overflow-hidden"
        >
          <p className="text-center text-slate-500 text-sm font-code mb-6 uppercase tracking-widest">Technologies I Use</p>
          <div className="flex gap-4 overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="flex gap-4 flex-shrink-0"
            >
              {[...techIcons, ...techIcons].map((tech, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 glass px-5 py-3 rounded-2xl flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white hover:border-purple-500/40 transition-colors"
                >
                  <span className="text-xl">{tech.emoji}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
