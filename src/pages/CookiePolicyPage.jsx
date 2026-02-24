function CookiePolicyPage({ language = 'en' }) {
  const isNl = language === 'nl'

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{isNl ? 'Cookiebeleid' : 'Cookie Policy'}</h1>
        <p className="mt-4 text-slate-600">
          {isNl
            ? 'Deze pagina legt uit welke cookies op deze website worden gebruikt en hoe je je voorkeuren beheert.'
            : 'This page explains what cookies are used on this website and how you can manage your preferences.'}
        </p>

        <div className="mt-8 space-y-6 text-slate-700">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">{isNl ? 'Cookiecategorieen' : 'Cookie categories'}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>{isNl ? 'Noodzakelijk' : 'Necessary'}:</strong> {isNl ? 'vereist voor basisfunctionaliteit en beveiliging.' : 'required for core functionality and security.'}</li>
              <li><strong>{isNl ? 'Functioneel' : 'Functional'}:</strong> {isNl ? 'onthoudt voorkeuren zoals taalinstellingen.' : 'store non-essential preferences (for example language settings).'}</li>
              <li><strong>Analytics:</strong> {isNl ? 'meet verkeer en gedrag geaggregeerd.' : 'measure traffic and behavior in an aggregated way.'}</li>
              <li><strong>Marketing:</strong> {isNl ? 'voor campagne- en advertentietracking.' : 'campaign and advertisement-related tracking.'}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">{isNl ? 'Toestemming beheren' : 'Consent management'}</h2>
            <p className="mt-2">
              {isNl ? 'Optionele cookies worden alleen geactiveerd na jouw toestemming. Je kunt dit altijd wijzigen via ' : 'Optional cookies are only enabled after your consent. You can update your choices any time via '}
              <strong>{isNl ? 'Cookie-instellingen' : 'Cookie Settings'}</strong>
              {isNl ? ' in de footer.' : ' in the footer.'}
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}

export default CookiePolicyPage
