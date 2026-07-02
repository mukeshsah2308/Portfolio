import { motion } from 'framer-motion'
import { Mail, Heart, ArrowUp } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

const socials = [
  { icon: FaGithub, href: 'https://github.com/mukeshsah2308', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/mukesh-sah01/', label: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/mukeshsah_11/', label: 'Instagram' },
  { icon: FaXTwitter, href: 'https://x.com/mukeshshah2308', label: 'X' },
  { icon: Mail, href: 'mailto:[EMAIL_ADDRESS]', label: 'Email' },
]

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                MS
              </div>
              <span className="font-bold text-white text-lg">
                Mukesh<span className="text-gradient">.</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Full Stack Developer crafting beautiful and performant web experiences.
              Open to freelance and full-time opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-500 hover:text-purple-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Connect</h4>
            <div className="flex gap-3 mb-6">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  aria-label={s.label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/40 transition-colors"
                >
                  <s.icon size={16} />
                </motion.a>
              ))}
            </div>
            <div className="glass rounded-2xl p-4 text-sm">
              <p className="text-slate-400 mb-1">Let's build something amazing</p>
              <a href="mailto:mukeshsah2308@gmail.com" className="text-purple-400 font-semibold hover:text-purple-300 transition-colors text-sm">
                mukeshsah2308@gmail.com→
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            Built with <Heart size={14} className="text-rose-500 fill-rose-500" /> using React & Tailwind CSS
            &nbsp;·&nbsp; © {new Date().getFullYear()} Mukesh Sharma
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/40 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
