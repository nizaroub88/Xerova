function PrivacyPolicyPage({ language = 'en' }) {
  const isNl = language === 'nl'

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{isNl ? 'Privacybeleid' : 'Privacy Policy'}</h1>
        <p className="mt-4 text-slate-600">
          {isNl
            ? 'Deze pagina legt uit hoe Xerova persoonsgegevens verwerkt in lijn met de AVG/GDPR-principes.'
            : 'This page explains how Xerova processes personal data in line with GDPR/AVG principles.'}
        </p>

        <div className="mt-8 space-y-6 text-slate-700">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">{isNl ? 'Verwerkingsverantwoordelijke' : 'Data Controller'}</h2>
            <p className="mt-2">Xerova</p>
            <p>{isNl ? 'KVK: 99634546' : 'Chamber of Commerce (KVK): 99634546'}</p>
            <p>{isNl ? 'BTW: NL005399811B35' : 'VAT: NL005399811B35'}</p>
            <p>Contact: deeptone@xerova.info</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">{isNl ? 'Welke gegevens we verzamelen' : 'What data we collect'}</h2>
            <p className="mt-2">
              {isNl
                ? 'We verzamelen gegevens die je via contactformulieren of projectaanvragen invult, zoals naam, bedrijfsnaam, e-mail en projectinformatie.'
                : 'We collect data you provide via contact forms or project requests, such as your name, company, email, project requirements, and budget information.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">{isNl ? 'Waarom we gegevens verwerken' : 'Why we process data'}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>{isNl ? 'Om te reageren op vragen en projectaanvragen.' : 'To respond to inquiries and project requests.'}</li>
              <li>{isNl ? 'Om offertes, voorstellen en servicecommunicatie op te stellen.' : 'To prepare quotes, proposals, and service communication.'}</li>
              <li>{isNl ? 'Om websiteprestaties te verbeteren (alleen met toestemming).' : 'To improve website performance and user experience (only when consent is given).'}</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}

export default PrivacyPolicyPage
