import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../components/Button'

function AboutPage({ language = 'en' }) {
  const isNl = language === 'nl'

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute -left-16 top-12 h-64 w-64 rounded-full bg-cyan-200/45 blur-3xl float-soft" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl glow-pulse" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-amber-200/45 blur-3xl float-soft-delay" />

      <div className="relative mx-auto max-w-6xl">
        <div className="reveal-up mb-12 text-center">
          <p className="inline-block rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700">
            {isNl ? 'Over Xerova' : 'About Xerova'}
          </p>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-5xl">
            {isNl ? 'Websites met premium uitstraling en echte performance' : 'Websites that feel premium and perform hard'}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
            {isNl
              ? 'Xerova bouwt websites die meer doen dan alleen mooi zijn. We focussen op snelheid, vertrouwen, conversie en een ervaring die past bij je merk.'
              : 'Xerova builds websites that do more than look great. We focus on speed, trust, conversion, and a clean brand-aligned experience that helps you win customers.'}
          </p>
        </div>

        <div className="stagger mb-10 grid gap-6 md:grid-cols-3">
          <article className="hover-lift rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-4xl font-bold text-slate-900">500+</p>
            <p className="mt-2 text-slate-600">{isNl ? 'Projecten en iteraties opgeleverd in meerdere branches.' : 'Projects and iterations delivered across multiple industries.'}</p>
          </article>
          <article className="hover-lift rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-4xl font-bold text-slate-900">98%</p>
            <p className="mt-2 text-slate-600">{isNl ? 'Klanttevredenheid door duidelijke communicatie en vaste stappen.' : 'Client satisfaction driven by clear communication and fixed milestones.'}</p>
          </article>
          <article className="hover-lift rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-4xl font-bold text-slate-900">24h</p>
            <p className="mt-2 text-slate-600">{isNl ? 'Snelle terugkoppeling op intake, updates en vervolgstappen.' : 'Fast response times for intake, updates, and next steps.'}</p>
          </article>
        </div>

        <div className="mb-10 grid gap-6 lg:grid-cols-2">
          <article className="reveal-up-delay-1 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-2xl font-semibold text-slate-900">{isNl ? 'Hoe we werken' : 'How We Work'}</h2>
            <div className="space-y-3 text-slate-600">
              <p><span className="font-semibold text-slate-900">{isNl ? '1. Intake & strategie:' : '1. Intake & strategy:'}</span> {isNl ? 'doelen, doelgroep en scope helder zetten.' : 'align goals, audience, and scope.'}</p>
              <p><span className="font-semibold text-slate-900">{isNl ? '2. Design richting:' : '2. Design direction:'}</span> {isNl ? 'een stijl en structuur die past bij je merk.' : 'shape a visual style and structure that fits your brand.'}</p>
              <p><span className="font-semibold text-slate-900">{isNl ? '3. Build & optimalisatie:' : '3. Build & optimize:'}</span> {isNl ? 'development met focus op snelheid en conversie.' : 'development focused on speed and conversion.'}</p>
              <p><span className="font-semibold text-slate-900">{isNl ? '4. Launch & support:' : '4. Launch & support:'}</span> {isNl ? 'livegang, checks en doorontwikkeling.' : 'go live, validate, and improve where needed.'}</p>
            </div>
          </article>

          <article className="reveal-up-delay-2 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-2xl font-semibold text-slate-900">{isNl ? 'Waar we voor staan' : 'What We Stand For'}</h2>
            <ul className="space-y-3 text-slate-600">
              <li>{isNl ? 'Geen vage offertes: heldere scope en realistische inschatting vooraf.' : 'No vague proposals: clear scope and realistic estimates from day one.'}</li>
              <li>{isNl ? 'Geen template-gevoel: elk project krijgt een eigen identiteit.' : 'No template feel: every project gets its own identity.'}</li>
              <li>{isNl ? 'Geen trage websites: mobile-first performance is standaard.' : 'No slow websites: mobile-first performance is standard.'}</li>
              <li>{isNl ? 'Geen ruis in communicatie: korte lijnen en snelle beslissingen.' : 'No communication noise: short lines and fast decisions.'}</li>
            </ul>
          </article>
        </div>

        <div className="reveal-up shimmer-line rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              {isNl ? 'Klaar om je website serieus te upgraden?' : 'Ready to seriously upgrade your website?'}
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              {isNl
                ? 'Start je projectaanvraag en ontvang een duidelijke prijsinschatting op basis van je doelen, functies en scope.'
                : 'Start your project request and receive a clear estimate based on your goals, features, and scope.'}
            </p>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/start-project"><Button size="lg">{isNl ? 'Start je project' : 'Start Your Project'}<ArrowRight className="ml-2 inline-block" size={18} /></Button></Link>
            <Link to="/projecten"><Button variant="outline" size="lg">{isNl ? 'Bekijk projecten' : 'View Projects'}</Button></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage
