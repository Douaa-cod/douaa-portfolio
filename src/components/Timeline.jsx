import { motion } from 'framer-motion'
import { ExternalLink, Lock } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { experiences } from '../data/experiences'
import { stagger, fadeLeft } from '../lib/motion'

const containerVariants = stagger(0.1)
const itemVariants = fadeLeft(20)

function CompanyLogo({ name, isCurrent }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-base shrink-0 shadow-md ${
        isCurrent
          ? 'bg-gradient-to-br from-violet-600 to-pink-500'
          : 'bg-gradient-to-br from-violet-500 to-violet-600'
      }`}
    >
      {initials}
    </div>
  )
}

export default function Timeline() {
  const { t } = useLanguage()

  const items = t.experience.items.map((item) => ({
    ...item,
    ...(experiences.find((e) => e.id === item.id) || {}),
  }))

  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-50/30 dark:via-pink-900/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold mb-3 tracking-widest uppercase">
            {t.experience.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t.experience.title}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-violet-400/60 dark:from-violet-600/60 via-pink-300/30 dark:via-violet-600/30 to-transparent" />

          <div className="space-y-7">
            {items.map((item) => (
              <motion.div key={item.id} variants={itemVariants} className="relative pl-14">
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-5 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
                    item.isCurrent
                      ? 'bg-gradient-to-br from-violet-600 to-pink-500 shadow-violet-300 dark:shadow-violet-900'
                      : 'bg-gradient-to-br from-violet-500 to-violet-600'
                  }`}
                  style={item.isCurrent ? { boxShadow: '0 0 16px rgba(139,92,246,0.4)' } : undefined}
                >
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="group glass rounded-2xl p-6 hover:border-violet-300/60 dark:hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-200/40 dark:hover:shadow-violet-900/20 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <CompanyLogo name={item.company} isCurrent={item.isCurrent} />
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white text-base group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                          {item.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <p className="text-violet-600 dark:text-violet-400 text-sm font-medium">
                            {item.company}
                          </p>
                          {item.employmentType && (
                            <span className="text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.5 rounded-md bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-200/60 dark:border-pink-500/20">
                              {t.experience.employmentTypes[item.employmentType]}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono bg-violet-50 dark:bg-white/5 px-2.5 py-1 rounded-full border border-violet-100 dark:border-white/8 whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  {item.summary && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 italic mb-3">{item.summary}</p>
                  )}

                  {/* Tech stack */}
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Responsibilities */}
                  <ul className="space-y-1.5">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-pink-400 dark:bg-pink-500/70 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Featured projects */}
                  {item.projects && item.projects.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-violet-100 dark:border-white/8">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                        {t.experience.projectsLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.projects.map((project) =>
                          project.url ? (
                            <a
                              key={project.label}
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/20 hover:bg-violet-100 dark:hover:bg-violet-500/20 hover:border-violet-300 dark:hover:border-violet-500/40 transition-colors"
                            >
                              {project.label}
                              <ExternalLink size={11} />
                            </a>
                          ) : (
                            <span
                              key={project.label}
                              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/10"
                            >
                              {project.confidential && <Lock size={11} />}
                              {project.label}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
