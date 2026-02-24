import { Button } from '../components/Button'

function ContactPage({ language = 'en' }) {
  const isNl = language === 'nl'

  return (
    <section className="min-h-[70vh] bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-slate-900">{isNl ? 'Contact' : 'Contact'}</h1>
          <p className="text-lg text-slate-600">
            {isNl
              ? 'Klaar om je website naar het volgende niveau te brengen? Plan een call en wij maken een helder actieplan.'
              : 'Ready to take your website to the next level? Schedule a call and we will create a clear action plan.'}
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-2 text-xl font-semibold text-slate-900">{isNl ? 'Direct Contact' : 'Direct Contact'}</h2>
            <p className="mb-1 text-slate-600">deeptone@xerova.info</p>
            <p className="mb-1 text-slate-600">+31 6 14118732</p>
            <p className="text-slate-600">{isNl ? 'Ma-Vr: 09:00 - 18:00' : 'Mon-Fri: 09:00 - 18:00'}</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-2 text-xl font-semibold text-slate-900">{isNl ? 'Bedrijfsgegevens' : 'Company Details'}</h2>
            <p className="mb-1 text-slate-600">Owner: Xerova</p>
            <p className="mb-1 text-slate-600">{isNl ? 'KVK: 99634546' : 'Chamber of Commerce (KVK): 99634546'}</p>
            <p className="mb-1 text-slate-600">{isNl ? 'BTW: NL005399811B35' : 'VAT: NL005399811B35'}</p>
            <p className="text-slate-600">Contact: deeptone@xerova.info</p>
          </article>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-center text-white">
          <h3 className="mb-3 text-2xl font-bold">{isNl ? 'Plan een kennismakingsgesprek' : 'Schedule an Intro Call'}</h3>
          <p className="mb-6 text-indigo-100">
            {isNl
              ? 'Je ontvangt binnen 24 uur een reactie met een voorstel voor een kennismakingsgesprek.'
              : 'You will receive a response within 24 hours with a proposal for an intro call.'}
          </p>
          <Button variant="secondary" size="lg">{isNl ? 'Plan een call' : 'Schedule a Call'}</Button>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
