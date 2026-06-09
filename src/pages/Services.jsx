import { Link } from 'react-router-dom'
import BrandName from '../components/BrandName'
import SectionReveal from '../components/SectionReveal'
import { branches } from '../data/branches'

function Services() {
  return (
    <div className="bg-brand-surface pt-28">
      <section className="bg-gradient-to-br from-brand-dark via-brand-dark to-brand-primary-dark px-6 py-[4.75rem] text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-tight text-brand-accent-soft">Ambar şubeleri</p>
          <h1 className="mt-4 max-w-[44rem] text-4xl font-semibold tracking-[-0.03em] md:text-5xl md:leading-[1.1]">
            <BrandName className="text-brand-accent-soft drop-shadow-[0_0_26px_rgba(148,163,255,0.55)]" /> Lojistik şube ağı
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/65 md:text-lg">
            Şubelerimize tıklayarak lokasyon, telefon ve sorumlu personel bilgilerine hızlıca ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <SectionReveal className="px-6 py-[4.75rem] lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <Link
              to={`/services/${branch.slug}`}
              key={branch.slug}
              className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-brand-elevated shadow-soft transition duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-premium"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-7">
                <h2 className="text-xl font-semibold tracking-tight text-brand-foreground">{branch.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {branch.regions.split(', ').slice(0, 4).join(', ')}…
                </p>
                <p className="mt-5 text-sm font-semibold text-brand-accent">Detayları görüntüle →</p>
              </div>
            </Link>
          ))}
        </div>
      </SectionReveal>
    </div>
  )
}

export default Services
