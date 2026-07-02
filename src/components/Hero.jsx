import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mail, Download } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

const socials = [
  { icon: FaGithub, href: 'https://github.com/mukeshsah2308', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/mukesh-sah01/', label: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/mukeshsah_11/', label: 'Instagram' },
  { icon: FaXTwitter, href: 'https://x.com/mukeshshah2308', label: 'X' },
  { icon: Mail, href: 'mailto:mukeshsah2308@gmail.com', label: 'Email' },
]

const roles = ['Software Developer', 'React.js', 'Fastify', 'Full-Stack']

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-violet-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
        {/* Left — Text Content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
          >
            {/* <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm text-slate-300 font-code">Available for work</span> */}
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-purple-400 font-semibold text-lg mb-3 font-code"
          >
            Hi there! 👋 I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight"
          >
            Mukesh
            <br />
            <span className="text-gradient">Sah</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-400 mb-6 h-9 flex items-center justify-center lg:justify-start"
          >
            <TypingText words={roles} />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-slate-400 text-lg max-w-xl leading-relaxed mb-8"
          >
            Building modern full-stack web applications with React.js, Fastify, Node.js, and SQL Server.
            Focused on secure APIs, responsive interfaces, and production-ready code.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168,85,247,0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-linear-to-r from-purple-600 to-cyan-600 rounded-2xl text-white font-semibold text-lg animate-gradient"
            >
              View My Work
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-2xl text-white font-semibold text-lg flex items-center gap-2 hover:border-purple-500/50 transition-all"
            >
              <Download size={20} />
              Resume
            </motion.a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-4 justify-center lg:justify-start"
          >
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                aria-label={s.label}
                className="w-11 h-11 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
              >
                <s.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right — Avatar Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="relative shrink-0"
        >
          {/* Outer ring */}
          <div
            className="absolute rounded-full border-2 border-dashed border-purple-500/30 animate-spin-slow"
            style={{ inset: '-24px' }}
          />
          {/* Inner glow ring */}
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-purple-500/20 to-cyan-500/20 blur-xl" />

          {/* Avatar circle */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-purple-500/50 glow-purple animate-float">
            <div className="w-full h-full bg-linear-to-br from-purple-900 via-violet-800 to-cyan-900 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-linear-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white text-4xl font-black mx-auto mb-2">
                  M
                </div>
                <div className="text-white/60 text-sm font-code">@codewithmukesh</div>
              </div>
            </div>
          </div>

          {/* Floating tech badges */}
         <FloatingBadge
  className="absolute -top-4 -right-4"
  icon="⚛️"
  label="React.js"
  delay={0}
/>

<FloatingBadge
  className="absolute -bottom-4 -left-4"
  icon="🟢"
  label="Node.js"
  delay={0.5}
/>

<FloatingBadge
  className="absolute top-1/2 -right-20 -translate-y-1/2"
  icon="⚡"
  label="Fastify"
  delay={1}
/>

<FloatingBadge
  className="absolute top-10 -left-16"
  icon="🔷"
  label="Redux Toolkit"
  delay={1.5}
/>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs font-code">Scroll down</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}

function FloatingBadge({ className, icon, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.8 + delay }}
      className={`${className} glass px-3 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold text-white animate-float`}
      style={{ animationDelay: `${delay}s` }}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </motion.div>
  )
}

function TypingText({ words }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    const speed = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = word.slice(0, displayed.length + 1)
        setDisplayed(next)
        if (next === word) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        const next = word.slice(0, displayed.length - 1)
        setDisplayed(next)
        if (next === '') {
          setIsDeleting(false)
          setIndex((i) => (i + 1) % words.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayed, isDeleting, index, words])

  return (
    <span className="text-gradient font-semibold">
      {displayed}
      <span className="border-r-2 border-purple-400 animate-pulse ml-0.5">&nbsp;</span>
    </span>
  )
}
