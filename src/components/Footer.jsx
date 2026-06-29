import { motion } from 'framer-motion'
import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const socialLinks = [
    { id: 'email', href: 'mailto:yazididouaa@gmail.com', icon: <Mail size={17} />, label: t.contact.email },
    {
      id: 'linkedin',
      href: 'https://www.linkedin.com/in/douaa-yazidi-a84862150/',
      icon: <Linkedin size={17} />,
      label: t.contact.linkedin,
    },
    { id: 'phone', href: 'tel:+21651199122', icon: <Phone size={17} />, label: t.contact.phone },
  ]

  return (
    <footer className="border-t border-violet-100 dark:border-white/8 bg-page-light dark:bg-page-dark">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center font-bold text-xs text-white">
              DY
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Douaa Yazidi</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.footer.role}</p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ id, href, icon, label }) => (
              <a
                key={id}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-100 dark:hover:bg-violet-500/10 border border-transparent hover:border-violet-200 dark:hover:border-violet-500/20 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-100 dark:hover:bg-white/8 border border-violet-100 dark:border-white/10 hover:border-violet-200 dark:hover:border-white/20 transition-all duration-200"
            aria-label={t.footer.backToTop}
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-violet-100/60 dark:border-white/5 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Douaa Yazidi · {t.footer.location} ·{' '}
            <span className="text-gradient font-medium">{t.footer.built}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
