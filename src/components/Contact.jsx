import { motion } from 'framer-motion'
import { Mail, Linkedin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { stagger, fadeUp } from '../lib/motion'
import { trackEvent } from '../lib/analytics'

const containerVariants = stagger(0.1)
const itemVariants = fadeUp(22)

export default function Contact() {
  const { t } = useLanguage()

  const contactMethods = [
    {
      id: 'email',
      icon: <Mail size={22} />,
      label: t.contact.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
      accent: {
        border: 'hover:border-violet-300/60 dark:hover:border-violet-500/40',
        icon: 'bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 group-hover:bg-violet-200 dark:group-hover:bg-violet-500/25',
        text: 'group-hover:text-violet-700 dark:group-hover:text-violet-300',
      },
    },
    {
      id: 'linkedin',
      icon: <Linkedin size={22} />,
      label: t.contact.linkedin,
      value: profile.linkedinHandle,
      href: profile.linkedinUrl,
      accent: {
        border: 'hover:border-blue-300/60 dark:hover:border-blue-500/40',
        icon: 'bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 group-hover:bg-blue-200 dark:group-hover:bg-blue-500/25',
        text: 'group-hover:text-blue-700 dark:group-hover:text-blue-300',
      },
    },
    {
      id: 'phone',
      icon: <Phone size={22} />,
      label: t.contact.phone,
      value: profile.phoneDisplay,
      href: profile.phoneHref,
      accent: {
        border: 'hover:border-pink-300/60 dark:hover:border-pink-500/40',
        icon: 'bg-pink-100 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400 group-hover:bg-pink-200 dark:group-hover:bg-pink-500/25',
        text: 'group-hover:text-pink-700 dark:group-hover:text-pink-300',
      },
    },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-200/30 dark:bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-pink-200/30 dark:bg-pink-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold mb-3 tracking-widest uppercase">
            {t.contact.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            {t.contact.title}{' '}
            <span className="text-gradient">{t.contact.titleHighlight}</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-4"
        >
          {contactMethods.map((method) => (
            <motion.a
              key={method.id}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent({ category: 'Contact', action: 'contact_method_click', label: method.id })
              }
              variants={itemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className={`group glass rounded-2xl p-6 ${method.accent.border} transition-all duration-300 flex flex-col items-center gap-3 text-center`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${method.accent.icon}`}
              >
                {method.icon}
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mb-1">
                  {method.label}
                </p>
                <p
                  className={`text-sm text-slate-700 dark:text-slate-300 ${method.accent.text} transition-colors font-medium`}
                >
                  {method.value}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-emerald-300/50 dark:border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/8 text-emerald-700 dark:text-emerald-400 text-sm font-medium"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          {t.contact.available}
        </motion.div>
      </div>
    </section>
  )
}
