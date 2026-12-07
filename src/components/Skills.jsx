import { motion } from 'framer-motion'
import { Globe, Code2, Server, ShoppingCart, Zap, GitBranch } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { expertiseCategories } from '../data/skills'
import { stagger, fadeUp } from '../lib/motion'

const iconMap = {
  Globe: <Globe size={20} />,
  Code2: <Code2 size={20} />,
  Server: <Server size={20} />,
  ShoppingCart: <ShoppingCart size={20} />,
  Zap: <Zap size={20} />,
  GitBranch: <GitBranch size={20} />,
}

const colorStyles = {
  violet: {
    dot: 'bg-violet-500',
    heading: 'text-violet-700 dark:text-violet-400',
    icon: 'bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400',
    tag: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20 hover:bg-violet-100 dark:hover:bg-violet-500/20',
  },
  indigo: {
    dot: 'bg-indigo-500',
    heading: 'text-indigo-700 dark:text-indigo-400',
    icon: 'bg-indigo-100 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    tag: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/20 hover:bg-indigo-100 dark:hover:bg-indigo-500/20',
  },
  sky: {
    dot: 'bg-sky-500',
    heading: 'text-sky-700 dark:text-sky-400',
    icon: 'bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400',
    tag: 'bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-500/20 hover:bg-sky-100 dark:hover:bg-sky-500/20',
  },
  teal: {
    dot: 'bg-teal-500',
    heading: 'text-teal-700 dark:text-teal-400',
    icon: 'bg-teal-100 dark:bg-teal-500/15 text-teal-600 dark:text-teal-400',
    tag: 'bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/20 hover:bg-teal-100 dark:hover:bg-teal-500/20',
  },
  pink: {
    dot: 'bg-pink-500',
    heading: 'text-pink-700 dark:text-pink-400',
    icon: 'bg-pink-100 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400',
    tag: 'bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/20 hover:bg-pink-100 dark:hover:bg-pink-500/20',
  },
  rose: {
    dot: 'bg-rose-500',
    heading: 'text-rose-700 dark:text-rose-400',
    icon: 'bg-rose-100 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400',
    tag: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20',
  },
}

const containerVariants = stagger(0.08)
const cardVariants = fadeUp(22)

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="expertise" className="section-padding relative">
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
            {t.expertise.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t.expertise.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto text-sm">{t.expertise.subtitle}</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {expertiseCategories.map((category) => {
            const styles = colorStyles[category.color]
            const name = t.expertise.categoryNames[category.id]
            const skills = category.skillsKey
              ? t.expertise.translatedSkills[category.skillsKey]
              : category.skills
            const note = t.expertise.categoryNotes[category.id]

            return (
              <motion.div
                key={category.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="glass rounded-2xl p-5 hover:border-violet-200 dark:hover:border-violet-500/20 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${styles.icon}`}>
                    {iconMap[category.icon]}
                  </div>
                  <h3 className={`font-semibold text-sm ${styles.heading}`}>{name}</h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-default transition-all duration-150 ${styles.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {note && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{note}</p>}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
