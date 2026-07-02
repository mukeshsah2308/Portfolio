import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Code2, Rocket, Heart, ShieldCheck } from 'lucide-react'

const stats = [
  { value: 'Modern', label: 'Full-Stack Apps', icon: Rocket },
  { value: 'Secure', label: 'Backend Systems', icon: ShieldCheck },
  { value: 'Clean', label: 'Maintainable Code', icon: Code2 },
  { value: 'Always', label: 'Learning & Growing', icon: Heart },
]

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* BG glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-code text-purple-400 text-sm mb-3 tracking-widest uppercase">Get to know me</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Card */}
              <div className="glass rounded-3xl p-1 glow-purple">
                <div className="bg-linear-to-br from-purple-900/50 to-cyan-900/30 rounded-[22px] p-8 h-72 flex items-center justify-center relative overflow-hidden">
                  {/* Code snippet decoration */}
                  <div className="absolute inset-0 p-6 font-code text-xs text-slate-500 leading-relaxed overflow-hidden select-none">
                    <p className="text-purple-400">
                      {'const'} <span className="text-cyan-400">developer</span> = {'{'}
                    </p>

                    <p className="ml-4 text-slate-400">
                      name: <span className="text-emerald-400">"Mukesh Sah"</span>,
                    </p>

                    <p className="ml-4 text-slate-400">
                      role: <span className="text-emerald-400">"Software Developer"</span>,
                    </p>

                    <p className="ml-4 text-slate-400">
                      skills: <span className="text-emerald-400">
                        ["React.js", "Fastify", "Node.js", "JavaScript", "Redux Toolkit", "SQL Server"]
                      </span>,
                    </p>

                    <p className="ml-4 text-slate-400">
                      languages: <span className="text-emerald-400">
                        ["Hindi", "English", "Nepali", "Maithili"]
                      </span>,
                    </p>



                    <p className="ml-4 text-slate-400">
                      passion: <span className="text-emerald-400">true</span>,
                    </p>

                    <p className="text-purple-400">{'}'}</p>
                  </div>
                  {/* Avatar overlay */}
                  {/* <div className="relative z-10 w-24 h-24 mt-15 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-purple-500/30">
                    M
                  </div> */}
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass px-3 py-2 rounded-2xl text-sm font-semibold text-white"
              >
                🚀 Ready to collaborate
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 glass px-3 py-2 rounded-2xl text-sm font-semibold text-white"
              >
                💡 Problem Solver
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Software Developer building{' '}
              <span className="text-gradient">modern full-stack applications</span>
            </h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a Software Developer with experience building modern full-stack web
                applications using React.js, Fastify, Node.js, JavaScript, Redux Toolkit, and SQL Server.
                I enjoy transforming ideas into scalable, secure, and user-friendly applications.
              </p>

              <p>
                My experience includes developing authentication systems, REST APIs, property
                management modules, file uploads, chat functionality, Firebase integration, and
                responsive user interfaces.
              </p>

              <p>
                Alongside development, I continuously improve my understanding of software
                engineering principles, Git, system design fundamentals, debugging, and backend
                architecture to write clean, maintainable, and production-ready code. I believe
                in continuous learning and enjoy solving challenging problems that help me grow
                as an engineer.
              </p>

              <p>
                I’m always open to connecting with developers, learning new technologies, and
                contributing to impactful software projects.
              </p>
            </div>

            {/* Tags */}
            {/* <div className="flex flex-wrap gap-2 mt-6 mb-8">
              {['React.js', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'GraphQL', 'Next.js'].map((tag) => (
                <span key={tag} className="px-3 py-1.5 glass rounded-full text-xs font-semibold text-purple-300 border border-purple-500/20">
                  {tag}
                </span>
              ))}
            </div> */}

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-cyan-600 rounded-xl text-white font-semibold"
            >
              Let's Connect →
            </motion.a>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 text-center group"
            >
              <stat.icon className="mx-auto mb-3 text-purple-400 group-hover:scale-110 transition-transform" size={28} />
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
