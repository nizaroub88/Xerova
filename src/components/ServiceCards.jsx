import { BiMoneyWithdraw, BiWrench } from 'react-icons/bi'
import { FaCode, FaGaugeHigh, FaPaintbrush } from 'react-icons/fa6'
import { ImOffice } from 'react-icons/im'

function ServiceCards() {
  const services = [
    {
      title: 'Web Design',
      description: 'Modern, professional design tailored to your brand.',
      icon: FaPaintbrush,
    },
    {
      title: 'React Development',
      description: 'Fast and scalable websites built with clean code.',
      icon: FaCode,
    },
    {
      title: 'Optimization',
      description: 'Focused on loading speed, structure, and discoverability.',
      icon: FaGaugeHigh,
    },
    {
      title: 'Maintenance',
      description: 'Regular updates and support for your website.',
      icon: BiWrench,  
    },
    {
      title: 'SEO',
      description: 'Improve your online visibility and reach more customers.',
      icon: ImOffice,
    },
    {
      title: 'E-commerce',
      description: 'Build a powerful online store with user-friendly features.',
      icon: BiMoneyWithdraw,
    }
  ]

  return (
    <div className="grid-3">
      {services.map((service) => {
        const Icon = service.icon
        return (
          <article key={service.title} className="card">
            <Icon size={24} color="#1d4ed8" />
            <h3>{service.title}</h3>
            <p style={{ color: '#334155' }}>{service.description}</p>
          </article>
        )
      })}
    </div>
  )
}

export default ServiceCards
