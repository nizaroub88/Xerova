import { ImageWithFallback } from './figma/ImageWithFallback'

export function PortfolioCard({ title, category, imageUrl, description, url }) {
  const content = (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <ImageWithFallback src={imageUrl} alt={title} className="h-56 w-full object-cover" />
      <div className="p-6">
        <p className="text-sm font-semibold text-indigo-600 mb-2">{category}</p>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600">{description}</p>
      </div>
    </article>
  )

  if (url) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className="block transition-transform hover:scale-[1.01]">
        {content}
      </a>
    )
  }

  return content
}
