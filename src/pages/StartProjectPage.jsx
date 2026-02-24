import { useMemo, useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { ArrowRight } from 'lucide-react'
import codingImage from '../assets/coding.jpg'
import cyberImage from '../assets/cyber.jpg'
import dataImage from '../assets/data.jpg'
import laptopImage from '../assets/laptop.jpg'
import womanImage from '../assets/mevrouw.jpg'
import calculatorImage from '../assets/rekenmachine.jpg'

const stepBackgrounds = { 1: womanImage, 2: calculatorImage, 3: laptopImage, 4: dataImage, 5: codingImage, 6: cyberImage, success: cyberImage }

function StartProjectPage({ language = 'en' }) {
  const isNl = language === 'nl'
  const [state, submitToFormspree] = useForm('xqedgjzr')
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    fullName: '', companyName: '', projectType: '', themeChoice: '', themeDetails: '',
    pageCount: '', languageCount: '', contentStatus: '', selectedFeatures: [],
    customIntegrations: [], additionalWishes: '', estimatedBudget: '', email: '', privacyAccepted: false,
  })

  const packageOptions = isNl
    ? [
        { value: 'Budget website', priceHint: 'Richtprijs: EUR 599 - EUR 900', description: 'Voor starters: 1-5 paginas, basisdesign, contactformulier en snelle livegang.' },
        { value: 'Standaard website', priceHint: 'Richtprijs: EUR 900 - EUR 2.500', description: 'Voor groeiende bedrijven: maatwerk secties, sterkere conversie en uitgebreidere content.' },
        { value: 'Custom website', priceHint: 'Richtprijs: vanaf EUR 2.500', description: 'Voor complexe projecten: API integraties, dashboards, portals en workflows op maat.' },
      ]
    : [
        { value: 'Budget website', priceHint: 'Estimated range: EUR 599 - EUR 900', description: 'For starters: 1-5 pages, core design, contact form, and quick launch.' },
        { value: 'Standard website', priceHint: 'Estimated range: EUR 900 - EUR 2,500', description: 'For growing businesses: custom sections, stronger conversion flow, and richer content structure.' },
        { value: 'Custom website', priceHint: 'Estimated range: from EUR 2,500', description: 'For complex projects: API integrations, dashboards, portals, and tailored business workflows.' },
      ]

  const themeOptions = isNl
    ? ['Zakelijk en strak', 'Modern en minimalistisch', 'Creatief en opvallend', 'Luxe en premium', 'Technologisch / futuristisch']
    : ['Corporate and clean', 'Modern and minimal', 'Creative and bold', 'Luxury and premium', 'Tech / futuristic']

  const featureOptions = isNl
    ? ['Contactformulier', 'Blog / nieuwssectie', 'Meertalige website', 'SEO basisoptimalisatie', 'Afspraak of boekingssysteem', 'Nieuwsbrief koppeling', 'Portfolio / cases', 'Chat of WhatsApp knop']
    : ['Contact form', 'Blog / news section', 'Multilingual website', 'Basic SEO optimization', 'Booking or appointment system', 'Newsletter integration', 'Portfolio / case studies', 'Chat or WhatsApp button']

  const customBuildOptions = isNl
    ? ['Database / API integratie', 'E-learning omgeving', 'Membership systeem', 'Mobiele app koppeling', 'Custom dashboard / portal']
    : ['Database / API integration', 'E-learning environment', 'Membership system', 'Mobile app connection', 'Custom dashboard / portal']

  const t = {
    requiredContinue: isNl ? 'Vul eerst alle verplichte velden in voordat je doorgaat.' : 'Please complete all required fields before continuing.',
    requiredSubmit: isNl ? 'Vul eerst alle verplichte velden in voordat je verstuurt.' : 'Please complete all required fields before submitting.',
    thanks: isNl ? 'Bedankt' : 'Thank you',
    received: isNl ? 'We hebben je aanvraag ontvangen met alle projectdetails. Je ontvangt snel een prijsinschatting op maat.' : 'We received your request with all project details. You will receive a tailored estimate shortly.',
    startProject: isNl ? 'Start je project' : 'Start your project',
    shareDetails: isNl ? 'Geef je gegevens zodat we je aanvraag persoonlijk kunnen behandelen.' : 'Share your details so we can handle your request personally.',
    yourName: isNl ? 'Jouw naam*' : 'Your name*',
    companyName: isNl ? 'Bedrijfsnaam*' : 'Company name*',
    choosePackage: isNl ? 'Kies je pakket' : 'Choose your package',
    packageInfo: isNl ? 'Zo kunnen we je project meteen in de juiste prijscategorie plaatsen.' : 'This helps us place your project in the right pricing range immediately.',
    themeScope: isNl ? 'Thema en scope' : 'Theme and scope',
    themeScopeInfo: isNl ? 'Deze info gebruiken we direct om de prijs strakker in te schatten.' : 'We use this information directly to estimate your project more accurately.',
    themeQuestion: isNl ? 'Welk thema past het best?' : 'Which theme fits best?',
    themeDetails: isNl ? 'Extra thema details (kleuren, voorbeelden, websites die je mooi vindt)' : 'Extra theme details (colors, examples, websites you like)',
    pages: isNl ? 'Aantal paginas*' : 'Number of pages*',
    languages: isNl ? 'Aantal talen*' : 'Number of languages*',
    contentQ: isNl ? 'Hoe ver is je content klaar?*' : 'How far is your content prepared?*',
    contentText: isNl ? 'Dit gaat over teksten, fotos en inhoud per pagina. Als alles al klaar is, kunnen we sneller en goedkoper bouwen.' : 'This covers text, images, and page content. If everything is ready, we can build faster and at lower cost.',
    contentPick: isNl ? 'Kies je content status' : 'Select content status',
    contentReady: isNl ? 'Alles is al klaar' : 'Everything is ready',
    contentPartial: isNl ? 'Deels klaar' : 'Partially ready',
    contentNot: isNl ? 'Nog niet klaar' : 'Not ready yet',
    features: isNl ? 'Functionaliteiten' : 'Features',
    featuresText: isNl ? 'Kies alles wat je nodig hebt. Meer functies betekent meestal hogere ontwikkelkosten.' : 'Select everything you need. More features usually mean higher development costs.',
    customIntegrations: isNl ? 'Custom koppelingen' : 'Custom integrations',
    customText: isNl ? 'Specifiek voor custom projecten: welke integraties moeten we bouwen?' : 'For custom projects: which integrations should we build?',
    budgetContact: isNl ? 'Budget en contact' : 'Budget and contact',
    budgetText: isNl ? 'Laat je richtbudget en extra wensen achter voor een realistische prijsinschatting.' : 'Share your budget range and extra requirements for a realistic estimate.',
    budgetInput: isNl ? 'Jouw richtbudget (bijv. EUR 1.500)*' : 'Your budget range (e.g. EUR 1,500)*',
    extraWishes: isNl ? 'Extra wensen, referenties, technische details...' : 'Extra requirements, references, technical details...',
    privacy: isNl ? 'Ik ga akkoord met het Privacybeleid*' : 'I agree with the Privacy Policy*',
    back: isNl ? 'Terug' : 'Back',
    next: isNl ? 'Volgende' : 'Next',
    sending: isNl ? 'Versturen...' : 'Sending...',
    submit: isNl ? 'Versturen' : 'Submit',
  }

  const isCustomProject = formData.projectType === (isNl ? 'Custom website' : 'Custom website')
  const visibleSteps = useMemo(() => (isCustomProject ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 6]), [isCustomProject])
  const totalSteps = visibleSteps.length
  const visibleStepIndex = Math.max(visibleSteps.indexOf(step), 0) + 1

  const toggleOption = (key, option) => {
    setFormData((prev) => {
      const exists = prev[key].includes(option)
      return { ...prev, [key]: exists ? prev[key].filter((item) => item !== option) : [...prev[key], option] }
    })
  }

  const validateStep = () => {
    if (step === 1) return formData.fullName.trim() && formData.companyName.trim()
    if (step === 2) return formData.projectType.length > 0
    if (step === 3) return formData.themeChoice && formData.pageCount.trim() && formData.languageCount.trim() && formData.contentStatus
    if (step === 6) return formData.estimatedBudget.trim() && formData.email.trim() && formData.privacyAccepted
    return true
  }

  const getNextStep = () => visibleSteps[Math.min(visibleSteps.indexOf(step) + 1, visibleSteps.length - 1)]
  const getPreviousStep = () => visibleSteps[Math.max(visibleSteps.indexOf(step) - 1, 0)]

  const handleNext = () => {
    if (!validateStep()) return setError(t.requiredContinue)
    setError('')
    setStep(getNextStep())
  }

  const handleBack = () => {
    setError('')
    setStep(getPreviousStep())
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validateStep()) return setError(t.requiredSubmit)
    setError('')
    submitToFormspree(event)
  }

  const stepProgress = `${(visibleStepIndex / totalSteps) * 100}%`
  const activeBackground = state.succeeded ? stepBackgrounds.success : stepBackgrounds[step]

  if (state.succeeded) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${activeBackground})` }}>
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl float-soft" />
        <div className="pointer-events-none absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl float-soft-delay" />
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 sm:px-8">
          <div className="reveal-up w-full rounded-2xl border border-white/25 bg-slate-900/45 p-8 text-white backdrop-blur-sm sm:p-12">
            <h1 className="mb-6 text-4xl font-semibold leading-tight sm:text-5xl">{t.thanks}, {formData.fullName || (isNl ? 'daar' : 'there')}.</h1>
            <p className="text-xl leading-relaxed text-slate-100 sm:text-2xl">{t.received}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${activeBackground})` }}>
      <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl float-soft" />
      <div className="pointer-events-none absolute right-0 top-8 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl glow-pulse" />
      <div className="pointer-events-none absolute -right-20 bottom-6 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl float-soft-delay" />
      <div className="absolute inset-0 bg-slate-950/70" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 sm:px-8">
        <div className="reveal-up w-full overflow-hidden rounded-2xl border border-white/25 bg-slate-900/45 text-white backdrop-blur-sm">
          <div className="h-1 w-full bg-white/20"><div className="shimmer-line h-full bg-amber-500 transition-all duration-300" style={{ width: stepProgress }} /></div>
          <form onSubmit={handleSubmit} className="px-6 py-8 sm:px-10 sm:py-10">
            {step === 1 && (
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">{t.startProject}<ArrowRight className="ml-3 inline-block" size={36} /></h1>
                <p className="text-2xl text-slate-100">{t.shareDetails}</p>
                <input name="fullName" placeholder={t.yourName} value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-7 py-5 text-xl text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                <input name="companyName" placeholder={t.companyName} value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-7 py-5 text-xl text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
              </div>
            )}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.choosePackage}</h2>
                <p className="text-2xl text-slate-100">{t.packageInfo}</p>
                <div className="space-y-4">
                  {packageOptions.map((option) => (
                    <button key={option.value} type="button" onClick={() => setFormData({ ...formData, projectType: option.value })} className={`w-full rounded-3xl border px-7 py-5 text-left transition ${formData.projectType === option.value ? 'border-amber-400 bg-white/30' : 'border-white/70 bg-white/20 hover:bg-white/25'}`}>
                      <p className="text-2xl font-semibold">{option.value}</p><p className="mt-1 text-amber-300">{option.priceHint}</p><p className="mt-2 text-slate-100">{option.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.themeScope}</h2>
                <p className="text-2xl text-slate-100">{t.themeScopeInfo}</p>
                <div className="space-y-3">
                  <p className="text-lg text-slate-100">{t.themeQuestion}</p>
                  {themeOptions.map((theme) => (
                    <button key={theme} type="button" onClick={() => setFormData({ ...formData, themeChoice: theme })} className={`w-full rounded-full border px-7 py-4 text-left text-xl transition ${formData.themeChoice === theme ? 'border-amber-400 bg-white/30' : 'border-white/70 bg-white/20 hover:bg-white/25'}`}>{theme}</button>
                  ))}
                </div>
                <textarea name="themeDetails" rows={3} value={formData.themeDetails} placeholder={t.themeDetails} onChange={(e) => setFormData({ ...formData, themeDetails: e.target.value })} className="w-full rounded-3xl border border-white/40 bg-white/20 px-6 py-4 text-lg text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input name="pageCount" type="number" min="1" placeholder={t.pages} value={formData.pageCount} onChange={(e) => setFormData({ ...formData, pageCount: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-6 py-4 text-lg text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                  <input name="languageCount" type="number" min="1" placeholder={t.languages} value={formData.languageCount} onChange={(e) => setFormData({ ...formData, languageCount: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-6 py-4 text-lg text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                </div>
                <div className="space-y-2">
                  <p className="text-lg text-slate-100">{t.contentQ}</p><p className="text-sm text-slate-200">{t.contentText}</p>
                  <select name="contentStatus" value={formData.contentStatus} onChange={(e) => setFormData({ ...formData, contentStatus: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-6 py-4 text-lg text-white outline-none backdrop-blur-sm focus:border-amber-400">
                    <option value="" className="text-slate-900">{t.contentPick}</option>
                    <option value={t.contentReady} className="text-slate-900">{t.contentReady}</option>
                    <option value={t.contentPartial} className="text-slate-900">{t.contentPartial}</option>
                    <option value={t.contentNot} className="text-slate-900">{t.contentNot}</option>
                  </select>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.features}</h2>
                <p className="text-2xl text-slate-100">{t.featuresText}</p>
                <div className="space-y-3">
                  {featureOptions.map((option) => {
                    const selected = formData.selectedFeatures.includes(option)
                    return <button key={option} type="button" onClick={() => toggleOption('selectedFeatures', option)} className={`flex w-full items-center justify-between rounded-full border px-7 py-4 text-left text-xl transition ${selected ? 'border-amber-400 bg-white/30' : 'border-white/70 bg-white/20 hover:bg-white/25'}`}><span>{option}</span><span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/90 text-sm">{selected ? 'x' : ''}</span></button>
                  })}
                </div>
              </div>
            )}
            {step === 5 && isCustomProject && (
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.customIntegrations}</h2>
                <p className="text-2xl text-slate-100">{t.customText}</p>
                <div className="space-y-3">
                  {customBuildOptions.map((option) => {
                    const selected = formData.customIntegrations.includes(option)
                    return <button key={option} type="button" onClick={() => toggleOption('customIntegrations', option)} className={`flex w-full items-center justify-between rounded-full border px-7 py-4 text-left text-xl transition ${selected ? 'border-amber-400 bg-white/30' : 'border-white/70 bg-white/20 hover:bg-white/25'}`}><span>{option}</span><span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/90 text-sm">{selected ? 'x' : ''}</span></button>
                  })}
                </div>
              </div>
            )}
            {step === 6 && (
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.budgetContact}</h2>
                <p className="text-2xl text-slate-100">{t.budgetText}</p>
                <input name="estimatedBudget" placeholder={t.budgetInput} value={formData.estimatedBudget} onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-7 py-5 text-xl text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                <input name="email" type="email" placeholder="E-mail*" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-full border border-white/40 bg-white/20 px-7 py-5 text-xl text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                <textarea name="additionalWishes" rows={5} value={formData.additionalWishes} onChange={(e) => setFormData({ ...formData, additionalWishes: e.target.value })} placeholder={t.extraWishes} className="w-full rounded-3xl border border-white/40 bg-white/20 px-6 py-5 text-lg text-white placeholder:text-slate-200 outline-none backdrop-blur-sm focus:border-amber-400" />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-sm text-red-300" />
                <label className="flex items-center gap-3 text-lg"><input type="checkbox" checked={formData.privacyAccepted} onChange={(e) => setFormData({ ...formData, privacyAccepted: e.target.checked })} className="h-6 w-6 rounded border-white/70 bg-white/20" /><span>{t.privacy}</span></label>
              </div>
            )}
            <input type="hidden" name="fullName" value={formData.fullName} />
            <input type="hidden" name="companyName" value={formData.companyName} />
            <input type="hidden" name="projectType" value={formData.projectType} />
            <input type="hidden" name="themeChoice" value={formData.themeChoice} />
            <input type="hidden" name="themeDetails" value={formData.themeDetails} />
            <input type="hidden" name="pageCount" value={formData.pageCount} />
            <input type="hidden" name="languageCount" value={formData.languageCount} />
            <input type="hidden" name="contentStatus" value={formData.contentStatus} />
            <input type="hidden" name="selectedFeatures" value={formData.selectedFeatures.join(', ')} />
            <input type="hidden" name="customIntegrations" value={formData.customIntegrations.join(', ')} />
            <input type="hidden" name="additionalWishesText" value={formData.additionalWishes} />
            <input type="hidden" name="estimatedBudget" value={formData.estimatedBudget} />
            {error && <p className="mt-6 text-sm text-red-300">{error}</p>}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button type="button" onClick={handleBack} className={`rounded-full border border-amber-500 px-10 py-3 text-2xl text-amber-400 transition hover:bg-amber-500/15 ${visibleStepIndex === 1 ? 'invisible' : ''}`}>{t.back}</button>
              {step !== visibleSteps[visibleSteps.length - 1]
                ? <button type="button" onClick={handleNext} className="rounded-full border border-amber-500 px-10 py-3 text-2xl text-amber-400 transition hover:bg-amber-500/15">{t.next}</button>
                : <button type="submit" disabled={state.submitting} className="rounded-full border border-amber-500 px-10 py-3 text-2xl text-amber-400 transition hover:bg-amber-500/15 disabled:opacity-60">{state.submitting ? t.sending : t.submit}</button>}
            </div>
            <ValidationError errors={state.errors} className="mt-4 text-sm text-red-300" />
          </form>
        </div>
      </div>
    </section>
  )
}

export default StartProjectPage
