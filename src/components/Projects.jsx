import { motion } from 'framer-motion'
import { ExternalLink, Lock } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { currentEngagements, featuredProjects } from '../data/projects'
import { stagger, fadeUp } from '../lib/motion'
import { trackEvent } from '../lib/analytics'

const containerVariants = stagger(0.09)
const cardVariants = fadeUp(26)

const statusBadgeClasses = {
  'in-development':
    'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/25',
  live: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/25',
  maintenance:
    'bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-500/25',
  'active-client':
    'bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/25',
  confidential:
    'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10',
}

function ProjectCard({ project, t, large = false }) {
  const handleCardClick = () => {
    trackEvent({ category: 'Project', action: 'project_click', label: project.title })
  }

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22 }}
      onClick={handleCardClick}
      className={`group glass rounded-2xl hover:border-violet-300/50 dark:hover:border-violet-500/30 transition-all duration-300 flex flex-col ${
        large ? 'p-8' : 'p-6'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <h3
            className={`font-semibold text-slate-900 dark:text-white leading-tight group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors ${
              large ? 'text-xl' : 'text-lg'
            }`}
          >
            {project.title}
          </h3>
          <p className="text-xs text-pink-600 dark:text-pink-400 mt-0.5 font-mono">{project.type}</p>
        </div>
        {project.status && (
          <div className="flex flex-col items-end shrink-0 gap-1">
            <span
              className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusBadgeClasses[project.status]}`}
            >
              {t.work.statusLabels[project.status]}
            </span>
            {project.statusNote && (
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                {t.work.statusNotes[project.statusNote]}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Description */}
      <p
        className={`text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-4 ${
          large ? 'text-base mt-2' : 'text-sm'
        }`}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div className={`flex flex-wrap gap-1.5 ${large ? 'mb-5' : 'mb-4'}`}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/10"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Link */}
      {(project.url || project.status === 'confidential') && (
        <div className="pt-3 border-t border-violet-100 dark:border-white/8">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-violet-700 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-300 transition-colors font-medium group/link"
            >
              <ExternalLink
                size={13}
                className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
              />
              {t.work.viewProject}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <Lock size={13} />
              {t.work.confidential}
            </span>
          )}
        </div>
      )}
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useLanguage()

  const current = currentEngagements.map((p) => ({
    ...p,
    ...(t.work.projects[p.id] || {}),
  }))

  const featured = featuredProjects.map((p) => ({
    ...p,
    ...(t.work.projects[p.id] || {}),
  }))

  return (
    <section id="work" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-50/30 dark:via-pink-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-3"
        >
          <p className="text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold mb-3 tracking-widest uppercase">
            {t.work.label}
          </p>
        </motion.div>

        {/* Current Engagements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t.work.currentTitle}
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto text-sm">
            {t.work.currentSubtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 gap-8 mb-20"
        >
          {current.map((project) => (
            <ProjectCard key={project.id} project={project} t={t} large />
          ))}
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t.work.featuredTitle}
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto text-sm">
            {t.work.featuredSubtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
