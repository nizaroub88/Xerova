export function ServiceCard({ icon, title, description }) {
  return (
    <article className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      <div className="text-indigo-600 mb-5">{icon}</div>
      <h3 className="text-xl font-semibold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </article>
  )
}
