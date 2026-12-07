import { motion } from 'framer-motion'
import { Globe, RefreshCw, Code2, Server, ShoppingCart, Wrench, Database, Zap, Handshake } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { serviceIcons } from '../data/services'
import { stagger, fadeUp } from '../lib/motion'

const iconComponents = { Globe, RefreshCw, Code2, Server, ShoppingCart, Wrench, Database, Zap, Handshake }

const cardAccents = [
  { border: 'hover:border-violet-300/60 dark:hover:border-violet-500/30', icon: 'bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400', glow: 'from-violet-100/80 dark:from-violet-600/15' },
  { border: 'hover:border-pink-300/60 dark:hover:border-pink-500/30', icon: 'bg-pink-100 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400', glow: 'from-pink-100/80 dark:from-pink-600/15' },
  { border: 'hover:border-indigo-300/60 dark:hover:border-indigo-500/30', icon: 'bg-indigo-100 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400', glow: 'from-indigo-100/80 dark:from-indigo-600/15' },
  { border: 'hover:border-sky-300/60 dark:hover:border-sky-500/30', icon: 'bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400', glow: 'from-sky-100/80 dark:from-sky-600/15' },
  { border: 'hover:border-teal-300/60 dark:hover:border-teal-500/30', icon: 'bg-teal-100 dark:bg-teal-500/15 text-teal-600 dark:text-teal-400', glow: 'from-teal-100/80 dark:from-teal-600/15' },
  { border: 'hover:border-rose-300/60 dark:hover:border-rose-500/30', icon: 'bg-rose-100 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400', glow: 'from-rose-100/80 dark:from-rose-600/15' },
]

const containerVariants = stagger(0.08)
const cardVariants = fadeUp(22)

export default function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/40 dark:via-violet-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold mb-3 tracking-widest uppercase">
            {t.services.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t.services.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto text-sm">{t.services.subtitle}</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {t.services.items.map((service, index) => {
            const accent = cardAccents[index % cardAccents.length]
            const IconComponent = iconComponents[serviceIcons[index]]

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`relative glass rounded-2xl p-6 overflow-hidden group transition-all duration-300 ${accent.border}`}
              >
                {/* Hover glow background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${accent.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400`}
                />

                {/* Icon */}
                <div className={`relative w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${accent.icon}`}>
                  {IconComponent && <IconComponent size={20} />}
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-base mb-1.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-center mt-14"
        >
          <p className="text-slate-500 dark:text-slate-400 mb-5 text-sm">{t.services.ctaDesc}</p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-semibold transition-all duration-200 hover:shadow-xl hover:shadow-violet-400/25 hover:-translate-y-0.5"
          >
            {t.services.cta}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
