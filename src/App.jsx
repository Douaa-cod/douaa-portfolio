import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { useAnalytics } from './hooks/useAnalytics'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useAnalytics()

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-page-light dark:bg-page-dark text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
          <Header />
          <main>
            <Hero />
            <About />
            <Timeline />
            <Skills />
            <Projects />
            <Services />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}
