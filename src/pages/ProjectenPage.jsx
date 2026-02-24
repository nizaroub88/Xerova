import { PortfolioCard } from '../components/PortfolioCard'

function ProjectenPage({ language = 'en' }) {
  const isNl = language === 'nl'

  const projecten = [
    {
      title: 'AbdelVoorweert Campaign',
      category: isNl ? 'Politieke campagne website' : 'Political Campaign Website',
      description: isNl
        ? 'Website voor een politicus die de online betrokkenheid en het aantal stemmen aanzienlijk verhoogde.'
        : 'Website for a politician that significantly increased voter engagement and resulted in many more votes.',
      imageUrl: 'public/abdelprofiel.png',
      url: 'https://abdelvoorweert.nl',
    },
    {
      title: 'AB-Advies',
      category: isNl ? 'Asbest adviesbureau' : 'Asbestos consulting agency',
      description: isNl
        ? 'Website voor een adviesbureau die online zichtbaarheid en leadgeneratie sterk verbeterde.'
        : 'Website for a consulting firm that significantly improved online visibility and lead generation.',
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      url: 'https://abadvies.vercel.app',
    },
    {
      title: 'Deeptone',
      category: isNl ? 'AI-gedreven e-commerce optimalisatie' : 'AI-powered e-commerce optimization',
      description: isNl
        ? 'Snellere checkout flow en hogere conversie op productpaginas door UX-optimalisatie.'
        : 'Faster checkout flow and higher product-page conversion through UX optimization.',
      imageUrl: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      url: 'https://deeptone.online',
    },
  ]

  return (
    <section className="min-h-[70vh] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-slate-900">{isNl ? 'Projecten' : 'Projects'}</h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-600">
            {isNl
              ? 'Een selectie van recente projecten met focus op conversie, performance en merkbeleving.'
              : 'A selection of recent projects focused on conversion, performance, and brand experience.'}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projecten.map((project) => (
            <PortfolioCard
              key={project.title}
              title={project.title}
              category={project.category}
              description={project.description}
              imageUrl={project.imageUrl}
              url={project.url}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectenPage
