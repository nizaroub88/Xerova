import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { XerovaLogo } from './components/XerovaLogo'
import { Button } from './components/Button'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectenPage from './pages/ProjectenPage'
import ContactPage from './pages/ContactPage'
import StartProjectPage from './pages/StartProjectPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import CookiePolicyPage from './pages/CookiePolicyPage'

const LANGUAGE_KEY = 'xerova_language'
const COOKIE_KEY = 'xerova_cookie_preferences'
const COOKIE_VERSION = '2026-02'

const defaultCookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
  version: COOKIE_VERSION,
}

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [showLanguageModal, setShowLanguageModal] = useState(false)
  const [cookiePreferences, setCookiePreferences] = useState(defaultCookiePreferences)
  const [cookieDraft, setCookieDraft] = useState(defaultCookiePreferences)
  const [showCookieBanner, setShowCookieBanner] = useState(false)
  const [showCookieSettings, setShowCookieSettings] = useState(false)

  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY)
    if (!savedLanguage) {
      setShowLanguageModal(true)
    } else {
      setSelectedLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }

    const savedPreferences = localStorage.getItem(COOKIE_KEY)
    if (!savedPreferences) {
      setShowCookieBanner(true)
      return
    }

    try {
      const parsed = JSON.parse(savedPreferences)
      if (!parsed.version || parsed.version !== COOKIE_VERSION) {
        setShowCookieBanner(true)
        return
      }
      setCookiePreferences(parsed)
      setCookieDraft(parsed)
    } catch {
      setShowCookieBanner(true)
    }
  }, [])

  const saveLanguage = (languageCode) => {
    setSelectedLanguage(languageCode)
    localStorage.setItem(LANGUAGE_KEY, languageCode)
    document.documentElement.lang = languageCode
    setShowLanguageModal(false)
  }

  const saveCookiePreferences = (preferences) => {
    const payload = {
      ...preferences,
      necessary: true,
      version: COOKIE_VERSION,
      consentGivenAt: new Date().toISOString(),
    }
    localStorage.setItem(COOKIE_KEY, JSON.stringify(payload))
    setCookiePreferences(payload)
    setCookieDraft(payload)
    setShowCookieBanner(false)
    setShowCookieSettings(false)
  }

  const handleAcceptAllCookies = () => {
    saveCookiePreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    })
  }

  const handleRejectOptionalCookies = () => {
    saveCookiePreferences({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    })
  }

  const openCookieSettings = () => {
    setCookieDraft(cookiePreferences)
    setShowCookieSettings(true)
  }

  const isNl = selectedLanguage === 'nl'
  const t = {
    goHomeLabel: isNl ? 'Ga naar home' : 'Go to home',
    home: 'Home',
    about: isNl ? 'Over Ons' : 'About',
    projects: isNl ? 'Projecten' : 'Projects',
    contact: 'Contact',
    getStarted: isNl ? 'Start Nu' : 'Get Started',
    services: isNl ? 'Diensten' : 'Services',
    company: isNl ? 'Bedrijf' : 'Company',
    aboutUs: isNl ? 'Over Ons' : 'About Us',
    portfolio: 'Portfolio',
    privacyPolicy: isNl ? 'Privacybeleid' : 'Privacy Policy',
    cookiePolicy: isNl ? 'Cookiebeleid' : 'Cookie Policy',
    cookieSettings: isNl ? 'Cookie-instellingen' : 'Cookie Settings',
    country: isNl ? 'Nederland' : 'The Netherlands',
    vat: isNl ? 'BTW' : 'VAT',
    footerTagline: isNl
      ? 'Wij bouwen uitzonderlijke webervaringen voor bedrijven wereldwijd.'
      : 'Creating exceptional web experiences for businesses worldwide.',
    serviceWebDev: isNl ? 'Webdevelopment' : 'Web Development',
    serviceDesign: isNl ? 'UI/UX Design' : 'UI/UX Design',
    serviceEcom: isNl ? 'E-commerce' : 'E-commerce',
    rights: isNl ? 'Alle rechten voorbehouden.' : 'All rights reserved.',
    languageTitle: isNl ? 'Kies je taal' : 'Choose your language',
    languageText: isNl
      ? 'Selecteer je voorkeurstaal voor je bezoek. Je kunt dit later aanpassen in je browserinstellingen.'
      : 'Select your preferred language for your visit. You can change this later in your browser settings.',
    cookieBannerTitle: isNl ? 'Cookies en privacyvoorkeuren' : 'Cookies and privacy preferences',
    cookieBannerText: isNl
      ? 'We gebruiken noodzakelijke cookies voor beveiliging en basisfunctionaliteit. Optionele cookies gebruiken we alleen met jouw toestemming.'
      : 'We use essential cookies to keep this website secure and functional. Optional cookies are only used with your consent.',
    rejectOptional: isNl ? 'Optioneel weigeren' : 'Reject optional',
    customize: isNl ? 'Aanpassen' : 'Customize',
    acceptAll: isNl ? 'Alles accepteren' : 'Accept all',
    cookieSettingsTitle: isNl ? 'Cookie-instellingen' : 'Cookie settings',
    cookieSettingsText: isNl
      ? 'Kies welke optionele cookies je toestaat. Noodzakelijke cookies staan altijd aan.'
      : 'Configure which optional cookies you allow. Essential cookies are always enabled.',
    necessary: isNl ? 'Noodzakelijke cookies' : 'Necessary cookies',
    necessaryText: isNl ? 'Vereist voor basisfunctionaliteit van de website.' : 'Required for basic website functionality.',
    functional: isNl ? 'Functionele cookies' : 'Functional cookies',
    functionalText: isNl ? 'Onthouden voorkeuren zoals taal en instellingen.' : 'Remember preferences like language and settings.',
    analytics: isNl ? 'Analytics cookies' : 'Analytics cookies',
    analyticsText: isNl ? 'Helpen ons gebruik geanonimiseerd te meten.' : 'Help us understand website usage anonymously.',
    marketing: isNl ? 'Marketing cookies' : 'Marketing cookies',
    marketingText: isNl ? 'Gebruikt voor campagne- en advertentieoptimalisatie.' : 'Used for campaign and advertising optimization.',
    cancel: isNl ? 'Annuleren' : 'Cancel',
    savePreferences: isNl ? 'Voorkeuren opslaan' : 'Save preferences',
  }

  return (
    <div className="size-full min-h-screen bg-white">
      {showLanguageModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-slate-900">{t.languageTitle}</h2>
            <p className="mt-2 text-slate-600">{t.languageText}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => saveLanguage('en')}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                English
              </button>
              <button
                type="button"
                onClick={() => saveLanguage('nl')}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Nederlands
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" aria-label={t.goHomeLabel}>
            <XerovaLogo variant="default" size="sm" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="text-slate-700 transition-colors hover:text-indigo-600">{t.home}</Link>
            <Link to="/about" className="text-slate-700 transition-colors hover:text-indigo-600">{t.about}</Link>
            <Link to="/projecten" className="text-slate-700 transition-colors hover:text-indigo-600">{t.projects}</Link>
            <Link to="/contact" className="text-slate-700 transition-colors hover:text-indigo-600">{t.contact}</Link>
          </div>

          <Link to="/start-project">
            <Button size="sm">{t.getStarted}</Button>
          </Link>
        </div>

        <div className="border-t border-slate-200 md:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm">
            <Link to="/" className="whitespace-nowrap text-slate-700 transition-colors hover:text-indigo-600">{t.home}</Link>
            <Link to="/about" className="whitespace-nowrap text-slate-700 transition-colors hover:text-indigo-600">{t.about}</Link>
            <Link to="/projecten" className="whitespace-nowrap text-slate-700 transition-colors hover:text-indigo-600">{t.projects}</Link>
            <Link to="/contact" className="whitespace-nowrap text-slate-700 transition-colors hover:text-indigo-600">{t.contact}</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 md:pt-20">
        <Routes>
          <Route path="/" element={<HomePage language={selectedLanguage} />} />
          <Route path="/about" element={<AboutPage language={selectedLanguage} />} />
          <Route path="/projecten" element={<ProjectenPage language={selectedLanguage} />} />
          <Route path="/contact" element={<ContactPage language={selectedLanguage} />} />
          <Route path="/start-project" element={<StartProjectPage language={selectedLanguage} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage language={selectedLanguage} />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage language={selectedLanguage} />} />
        </Routes>
      </main>

      <footer className="bg-slate-900 px-4 py-12 text-slate-400 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4"><XerovaLogo variant="minimal" size="sm" /></div>
              <p className="text-sm">{t.footerTagline}</p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-white">{t.services}</h4>
              <ul className="space-y-2 text-sm">
                <li>{t.serviceWebDev}</li>
                <li>{t.serviceDesign}</li>
                <li>{t.serviceEcom}</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-white">{t.company}</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="transition-colors hover:text-white">{t.aboutUs}</Link></li>
                <li><Link to="/projecten" className="transition-colors hover:text-white">{t.portfolio}</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-white">{t.contact}</Link></li>
                <li><Link to="/privacy-policy" className="transition-colors hover:text-white">{t.privacyPolicy}</Link></li>
                <li><Link to="/cookie-policy" className="transition-colors hover:text-white">{t.cookiePolicy}</Link></li>
                <li>
                  <button type="button" onClick={openCookieSettings} className="transition-colors hover:text-white">
                    {t.cookieSettings}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-white">{t.contact}</h4>
              <ul className="space-y-2 text-sm">
                <li>deeptone@xerova.info</li>
                <li>+31 6 14118732</li>
                <li>{t.country}</li>
                <li>KVK: 99634546</li>
                <li>{t.vat}: NL005399811B35</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Xerova. {t.rights}</p>
          </div>
        </div>
      </footer>

      {showCookieBanner && (
        <div className="fixed inset-0 z-[125] flex items-center justify-center bg-slate-950/65 px-4">
          <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-10">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t.cookieBannerTitle}</h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">{t.cookieBannerText}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleRejectOptionalCookies}
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-base"
              >
                {t.rejectOptional}
              </button>
              <button
                type="button"
                onClick={openCookieSettings}
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-base"
              >
                {t.customize}
              </button>
              <button
                type="button"
                onClick={handleAcceptAllCookies}
                className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 sm:text-base"
              >
                {t.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}

      {showCookieSettings && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-slate-900">{t.cookieSettingsTitle}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.cookieSettingsText}</p>
            <div className="mt-5 space-y-4">
              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-900">{t.necessary}</p>
                  <p className="text-sm text-slate-600">{t.necessaryText}</p>
                </div>
                <input type="checkbox" checked disabled className="h-5 w-5" />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-900">{t.functional}</p>
                  <p className="text-sm text-slate-600">{t.functionalText}</p>
                </div>
                <input type="checkbox" checked={cookieDraft.functional} onChange={(event) => setCookieDraft((prev) => ({ ...prev, functional: event.target.checked }))} className="h-5 w-5" />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-900">{t.analytics}</p>
                  <p className="text-sm text-slate-600">{t.analyticsText}</p>
                </div>
                <input type="checkbox" checked={cookieDraft.analytics} onChange={(event) => setCookieDraft((prev) => ({ ...prev, analytics: event.target.checked }))} className="h-5 w-5" />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-900">{t.marketing}</p>
                  <p className="text-sm text-slate-600">{t.marketingText}</p>
                </div>
                <input type="checkbox" checked={cookieDraft.marketing} onChange={(event) => setCookieDraft((prev) => ({ ...prev, marketing: event.target.checked }))} className="h-5 w-5" />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setShowCookieSettings(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                {t.cancel}
              </button>
              <button type="button" onClick={() => saveCookiePreferences(cookieDraft)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
                {t.savePreferences}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
