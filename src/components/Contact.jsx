import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa6'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'mukeshsah2308@gmail.com', href: 'mailto:[EMAIL_ADDRESS]', color: 'text-purple-400' },
  { icon: Phone, label: 'Phone', value: '+91 9258619306', href: 'tel:+919258619306', color: 'text-cyan-400' },
  { icon: MapPin, label: 'Location', value: 'Dehradun, Uttarakhand, India', href: '#', color: 'text-emerald-400' },
]

const socials = [
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-sky-400' },
  { icon: Mail, href: 'mailto:[EMAIL_ADDRESS]', label: 'Email', color: 'hover:text-purple-400' },
]

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800))
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-code text-pink-400 text-sm mb-3 tracking-widest uppercase">Get in touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? My inbox is always open.
            I'll get back to you within 24 hours!
          </p>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact cards */}
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 glass rounded-2xl p-5 group hover:border-purple-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <info.icon className={info.color} size={22} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-code uppercase tracking-wider">{info.label}</p>
                  <p className="text-white font-semibold text-sm mt-0.5">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-5"
            >
              <p className="text-slate-400 text-sm font-semibold mb-4">Find me on social media</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    aria-label={s.label}
                    className={`w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center text-slate-400 ${s.color} transition-colors`}
                  >
                    <s.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability banner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-5 border border-emerald-500/20"
            >
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div>
                  <p className="text-white font-semibold text-sm">Available for collaboration</p>
                  <p className="text-slate-500 text-xs mt-0.5">Response time: within 24 hours</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12 gap-4"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 size={40} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-slate-400">Thanks for reaching out. I'll get back to you soon!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Your Name"
                      name="name"
                      type="text"
                      placeholder="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="name@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <InputField
                    label="Subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration..."
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                  <div>
                    <label className="block text-slate-400 text-sm font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-linear-to-r from-purple-600 to-cyan-600 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <><Loader2 size={20} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={18} /> Send Message</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function InputField({ label, name, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label className="block text-slate-400 text-sm font-semibold mb-2">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all"
      />
    </div>
  )
}
