import { Code2, Palette, Rocket, Zap, Users, Shield, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { ServiceCard } from '../components/ServiceCard'
import { PortfolioCard } from '../components/PortfolioCard'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'

function HomePage({ language = 'en' }) {
  const isNl = language === 'nl'

  const t = {
    badge: isNl ? 'Premium Weboplossingen' : 'Premium Web Solutions',
    heroTitle: isNl ? 'Wij bouwen indrukwekkende websites voor jouw bedrijf' : 'We Build Stunning Websites For Your Business',
    heroText: isNl
      ? 'Transformeer je visie naar een sterke online aanwezigheid. Wij bouwen maatwerk websites die groei en resultaat leveren.'
      : 'Transform your vision into a powerful digital presence. We create custom websites that drive growth, engage users, and deliver results.',
    startProject: isNl ? 'Start je project' : 'Start Your Project',
    viewWork: isNl ? 'Bekijk ons werk' : 'View Our Work',
    projectsCompleted: isNl ? 'Projecten afgerond' : 'Projects Completed',
    clientSatisfaction: isNl ? 'Klanttevredenheid' : 'Client Satisfaction',
    pricesGuaranteed: isNl ? 'Beste prijs garantie' : 'Prices Guaranteed',
    techTitle: isNl ? 'Technologieen waarmee wij bouwen' : 'Tech We Build With',
    techSubtitle: isNl ? 'Van simpele websites tot volledig maatwerk platforms' : 'From simple websites to fully custom platforms',
    servicesTitle: isNl ? 'Onze diensten' : 'Our Services',
    servicesSubtitle: isNl ? 'Complete weboplossingen afgestemd op jouw bedrijf' : 'Comprehensive web solutions tailored to your business needs',
    projectsTitle: isNl ? 'Onze projecten' : 'Our Projects',
    projectsSubtitle: isNl
      ? 'Een selectie van recente projecten gebouwd voor groei, snelheid en vertrouwen.'
      : 'A selection of our latest projects built for growth, speed, and trust.',
    viewProjects: isNl ? 'Bekijk projecten' : 'View Our Projects',
    quoteTitle: isNl ? 'Vraag een offerte aan' : 'Request a Quote',
    quoteSubtitle: isNl
      ? 'Prijsindicatie voor je project. Definitieve prijs hangt af van paginas, functies en doelen.'
      : 'Price indication for your project. Final quote depends on pages, features, and goals.',
    startingFrom: isNl ? 'Vanaf EUR 599' : 'Starting from EUR 599',
    requestQuote: isNl ? 'Offerte aanvragen' : 'Request a Quote',
  }

  const techRowA = ['JavaScript', 'HTML5', 'React', 'Laravel', 'ASP.NET', 'C++', 'Python', 'WordPress', 'Node.js', 'TypeScript']
  const techRowB = ['Next.js', 'Vue', 'PHP', '.NET Core', 'Tailwind CSS', 'MySQL', 'PostgreSQL', 'REST API', 'Shopify', 'WooCommerce']

  const recentProjects = [
    {
      title: 'AbdelVoorweert Campaign',
      category: isNl ? 'Politieke campagne website' : 'Political Campaign Website',
      imageUrl: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      description: isNl
        ? 'Campagnewebsite die de betrokkenheid van kiezers sterk verhoogde.'
        : 'Campaign website that boosted voter engagement and delivered a clear message across all devices.',
      url: 'https://abdelvoorweert.nl',
    },
    {
      title: 'Studio Vero',
      category: isNl ? 'Portfolio website' : 'Portfolio Website',
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      description: isNl
        ? 'Visueel portfolio met snellere mobiele prestaties en sterkere merkconsistentie.'
        : 'A visual-first portfolio with faster mobile performance and stronger brand consistency.',
    },
    {
      title: 'TasteLocal',
      category: 'E-commerce',
      imageUrl: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      description: isNl
        ? 'Conversiegerichte webshop met een betere checkout flow en geoptimaliseerde productpagina’s.'
        : 'Conversion-focused webshop with a cleaner checkout flow and optimized product pages.',
    },
  ]

  const serviceItems = [
    {
      icon: <Code2 size={40} />,
      title: isNl ? 'Maatwerk Webdevelopment' : 'Custom Web Development',
      description: isNl
        ? 'Maatwerk websites met moderne technologie, gebouwd voor performance en schaalbaarheid.'
        : 'Bespoke websites built with cutting-edge technologies, optimized for performance and scalability.',
    },
    {
      icon: <Palette size={40} />,
      title: 'UI/UX Design',
      description: isNl ? 'Sterke, gebruiksvriendelijke designs die converteren.' : 'Beautiful, intuitive designs that captivate users and drive conversions.',
    },
    {
      icon: <Rocket size={40} />,
      title: isNl ? 'E-commerce Oplossingen' : 'E-commerce Solutions',
      description: isNl
        ? 'Krachtige webshops met soepele checkout en betrouwbare betaalintegraties.'
        : 'Powerful online stores with seamless checkout experiences and secure payment integration.',
    },
    {
      icon: <Zap size={40} />,
      title: isNl ? 'Performance Optimalisatie' : 'Performance Optimization',
      description: isNl ? 'Snelle laadtijden en vloeiende interacties op elk device.' : 'Lightning-fast load times and smooth interactions for the best user experience.',
    },
    {
      icon: <Users size={40} />,
      title: isNl ? 'CMS Integratie' : 'CMS Integration',
      description: isNl
        ? 'Content makkelijk beheren met systemen die je team direct begrijpt.'
        : 'Easy-to-manage content systems that put you in control of your website.',
    },
    {
      icon: <Shield size={40} />,
      title: isNl ? 'Onderhoud & Support' : 'Maintenance & Support',
      description: isNl
        ? 'Doorlopende support zodat je website veilig, actueel en stabiel blijft.'
        : 'Ongoing support to keep your website secure, updated, and running smoothly.',
    },
  ]

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-12 px-4 sm:px-6">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-cyan-300/35 blur-3xl glow-pulse" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl float-soft" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-amber-200/35 blur-3xl float-soft-delay" />
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
            <div className="relative z-10 space-y-6 sm:space-y-8">
              <div className="reveal-up inline-block rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">{t.badge}</div>
              <h1 className="reveal-up-delay-1 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">{t.heroTitle}</h1>
              <p className="reveal-up-delay-2 text-lg leading-relaxed text-slate-600 sm:text-xl">{t.heroText}</p>
              <div className="reveal-up-delay-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link to="/start-project" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">{t.startProject}<ArrowRight className="ml-2 inline-block" size={20} /></Button>
                </Link>
                <Link to="/projecten" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">{t.viewWork}</Button>
                </Link>
              </div>
              <div className="reveal-up-delay-3 grid grid-cols-2 gap-5 pt-2 sm:flex sm:items-center sm:gap-8 sm:pt-4">
                <div><div className="text-3xl font-bold text-slate-900">500+</div><div className="text-sm text-slate-600">{t.projectsCompleted}</div></div>
                <div><div className="text-3xl font-bold text-slate-900">98%</div><div className="text-sm text-slate-600">{t.clientSatisfaction}</div></div>
                <div><div className="text-3xl font-bold text-slate-900">Best</div><div className="text-sm text-slate-600">{t.pricesGuaranteed}</div></div>
              </div>
            </div>
            <div className="relative reveal-up-delay-2">
              <div className="glow-pulse absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 to-cyan-400 blur-3xl opacity-20" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1517309561013-16f6e4020305?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Team working"
                className="relative max-h-[440px] w-full rounded-3xl object-cover shadow-2xl float-soft"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="reveal-up mb-7 text-center">
            <p className="inline-block rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">{t.techTitle}</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">{t.techSubtitle}</h2>
          </div>
          <div className="space-y-3">
            <div className="marquee-mask py-2">
              <div className="marquee-track marquee-left">{[...techRowA, ...techRowA].map((item, i) => <span key={`a-${item}-${i}`} className="tech-pill">{item}</span>)}</div>
            </div>
            <div className="marquee-mask py-2">
              <div className="marquee-track marquee-right">{[...techRowB, ...techRowB].map((item, i) => <span key={`b-${item}-${i}`} className="tech-pill">{item}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal-up mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">{t.servicesTitle}</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600 sm:text-xl">{t.servicesSubtitle}</p>
          </div>
          <div className="stagger grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((item) => (
              <div key={item.title} className="hover-lift">
                <ServiceCard icon={item.icon} title={item.title} description={item.description} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal-up mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">{t.projectsTitle}</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600 sm:text-xl">{t.projectsSubtitle}</p>
          </div>
          <div className="stagger grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project) => (
              <div key={project.title} className="hover-lift">
                <PortfolioCard title={project.title} category={project.category} imageUrl={project.imageUrl} description={project.description} url={project.url} />
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/projecten">
              <Button variant="outline" size="lg">{t.viewProjects}</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="reveal-up shimmer-line hover-lift rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-12">
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">{t.quoteTitle}</h2>
              <p className="text-lg text-slate-600 sm:text-xl">{t.quoteSubtitle}</p>
              <p className="mt-3 font-semibold text-indigo-700">{t.startingFrom}</p>
            </div>
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-1 font-semibold text-slate-900">{isNl ? 'Starter Website' : 'Starter Website'}</p>
                <p className="text-sm text-slate-600">{isNl ? 'Vanaf EUR 599. Ideaal voor een eenvoudige bedrijfswebsite.' : 'From EUR 599. Ideal for a simple business website.'}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-1 font-semibold text-slate-900">{isNl ? 'Business Website' : 'Business Website'}</p>
                <p className="text-sm text-slate-600">{isNl ? 'EUR 800 tot EUR 1.500 voor meer paginas en conversiefocus.' : 'EUR 800 to EUR 1,500 for more pages and conversion focus.'}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-1 font-semibold text-slate-900">Custom / Advanced</p>
                <p className="text-sm text-slate-600">{isNl ? 'Vanaf EUR 2.500 voor custom functies, systemen of platformwerk.' : 'From EUR 2,500 for custom features, systems, or platform-level work.'}</p>
              </div>
            </div>
            <div className="flex justify-center">
              <Link to="/start-project" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">{t.requestQuote}<ArrowRight className="ml-2 inline-block" size={20} /></Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
