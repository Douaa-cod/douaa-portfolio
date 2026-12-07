import { motion } from 'framer-motion'
import { ArrowDown, ExternalLink, MapPin, Rocket, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { withYears } from '../data/profile'
import { trackEvent } from '../lib/analytics'

const badgeVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08 + 0.5, duration: 0.5, ease: 'easeOut' },
  }),
}

export default function Hero() {
  const { t } = useLanguage()

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background — dark mode: deep orbs / light mode: soft tints */}
      <div className="absolute inset-0 bg-page-light dark:bg-page-dark transition-colors duration-300">
        <div className="absolute inset-0 bg-gradient-radial from-violet-200/40 via-transparent to-transparent dark:from-violet-900/20" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-200/40 dark:bg-pink-600/8 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/5 w-64 h-64 bg-violet-200/50 dark:bg-violet-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/4 left-1/3 w-px h-32 bg-gradient-to-b from-transparent via-violet-400/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <div>
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-300/50 dark:border-violet-500/30 bg-violet-100/80 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 text-xs font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              {t.hero.available}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-3"
            >
              <span className="text-slate-900 dark:text-white">Douaa</span>{' '}
              <span className="text-gradient">Yazidi</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-300 font-semibold mb-1"
            >
              {t.hero.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-sm text-slate-500 dark:text-slate-400 mb-2 font-mono"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-6"
            >
              <MapPin size={14} className="text-violet-600 dark:text-violet-400" />
              {t.hero.location}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-lg"
            >
              {t.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                onClick={() => {
                  trackEvent({ category: 'CTA', action: 'view_work_click', label: 'Hero - View my work' })
                  scrollTo('#work')
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-semibold transition-all duration-200 hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-0.5 flex items-center gap-2"
              >
                {t.hero.cta1}
                <ExternalLink size={15} />
              </button>
              <button
                onClick={() => {
                  trackEvent({ category: 'CTA', action: 'lets_talk_click', label: "Hero - Let's talk" })
                  scrollTo('#contact')
                }}
                className="px-6 py-3 rounded-xl border border-violet-300 dark:border-white/15 text-violet-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-white/5 hover:border-violet-400 dark:hover:border-violet-500/50 font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                {t.hero.cta2}
              </button>
            </motion.div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {t.hero.badges.map((badge, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={badgeVariants}
                  initial="initial"
                  animate="animate"
                  className="px-3 py-1 rounded-full text-xs font-medium border border-violet-200 dark:border-white/10 bg-violet-50 dark:bg-white/5 text-violet-600 dark:text-slate-400 hover:text-violet-700 dark:hover:text-white hover:border-violet-400 dark:hover:border-violet-500/40 transition-all cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-400/20 to-pink-400/15 dark:from-violet-600/25 dark:to-pink-500/15 blur-2xl scale-110" />

              {/* Card */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden border border-violet-200/60 dark:border-white/10 shadow-2xl shadow-violet-200/40 dark:shadow-none">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-100/80 via-white/50 to-pink-100/60 dark:from-violet-900/40 dark:via-[#0f0e1e] dark:to-pink-900/20" />

                {/* Placeholder — replace with <img> once photo is added */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                    DY
                  </div>
                  <div className="text-center">
                    <p className="text-slate-800 dark:text-white font-semibold text-lg">Douaa Yazidi</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{t.hero.role}</p>
                  </div>
                </div>

                {/* Subtle grid overlay */}
                <div
                  className="absolute inset-0 opacity-[0.04] dark:opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>

              {/* Floating chips */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-6 glass rounded-xl px-3 py-2 flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300"
              >
                <Rocket size={13} />
                {withYears(t.hero.floatCard1)}
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-6 glass rounded-xl px-3 py-2 flex items-center gap-1.5 text-xs font-semibold text-pink-600 dark:text-pink-300"
              >
                <Sparkles size={13} />
                {t.hero.floatCard2}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo('#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors group"
        >
          <span className="text-xs font-medium">{t.hero.scroll}</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
