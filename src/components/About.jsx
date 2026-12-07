import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Linkedin, Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { profile, withYears } from '../data/profile'
import { getCvUrl, cvFileNames } from '../lib/cv'
import { trackEvent } from '../lib/analytics'
import { stagger, fadeUp } from '../lib/motion'

const containerVariants = stagger(0.12, 0.05)
const itemVariants = fadeUp(22, 0.55)

export default function About() {
  const { t, lang } = useLanguage()
  const cvUrl = getCvUrl(lang)

  const contactLinks = [
    { icon: <MapPin size={15} />, text: t.about.location },
    { icon: <Mail size={15} />, text: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={15} />, text: profile.phoneDisplay, href: profile.phoneHref },
    { icon: <Linkedin size={15} />, text: t.contact.linkedin, href: profile.linkedinUrl },
  ]

  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/50 dark:via-violet-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label + title */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.p
            variants={itemVariants}
            className="text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold mb-3 tracking-widest uppercase"
          >
            {t.about.label}
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white"
          >
            {t.about.title}
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Bio + contact */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p variants={itemVariants} className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-4">
              {t.about.bio1}
            </motion.p>
            <motion.p variants={itemVariants} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {t.about.bio2}
            </motion.p>
            <motion.p variants={itemVariants} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-9">
              {t.about.bio3}
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-2.5">
              {contactLinks.map(({ icon, text, href }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-violet-600 dark:text-violet-400 shrink-0">{icon}</span>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500 dark:text-slate-400">{text}</span>
                  )}
                </div>
              ))}
            </motion.div>

            {cvUrl && (
              <motion.a
                variants={itemVariants}
                href={cvUrl}
                download={cvFileNames[lang]}
                onClick={() => trackEvent({ category: 'CV', action: 'cv_download', label: lang })}
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-violet-300 dark:border-white/15 text-violet-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-white/5 hover:border-violet-400 dark:hover:border-violet-500/50 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download size={15} />
                {t.about.downloadCv}
              </motion.a>
            )}
          </motion.div>

          {/* Stats + domains + education */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
              {t.about.stats.map(({ value, label }, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-4 text-center hover:-translate-y-1 transition-transform duration-200"
                >
                  <p className="text-2xl font-bold text-gradient mb-0.5">{withYears(value)}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{label}</p>
                </div>
              ))}
            </motion.div>

            {/* What I do */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-3">
                {t.about.domainsTitle}
              </h3>
              <ul className="space-y-2">
                {t.about.domains.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-violet-500 dark:bg-violet-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-3">
                {t.about.educationTitle}
              </h3>
              <div className="space-y-3">
                {t.about.education.map(({ degree, school, year }, i) => (
                  <div key={i} className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-snug">{degree}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{school}</p>
                    </div>
                    <span className="text-xs text-violet-600 dark:text-violet-400 font-mono shrink-0">{year}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
