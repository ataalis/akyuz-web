import { Link, Navigate, useParams } from 'react-router-dom'
import BranchGallery from '../components/BranchGallery'
import BranchLocationMap from '../components/BranchLocationMap'
import SectionReveal from '../components/SectionReveal'
import { getBranchBySlug } from '../data/branches'

function BranchDetail() {
  const { slug } = useParams()
  const branch = getBranchBySlug(slug)

  if (!branch) {
    return <Navigate to="/services" replace />
  }

  return (
    <div className="bg-brand-surface pt-28">
      <section className="bg-gradient-to-br from-brand-dark via-brand-dark to-brand-primary-dark px-6 py-[4.75rem] text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-tight text-brand-accent-soft">Ambar şubesi</p>
          <h1 className="mt-4 max-w-[48rem] text-4xl font-semibold tracking-[-0.03em] md:text-5xl md:leading-[1.08]">
            {branch.name}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/65 md:text-lg">
            Bölgesel taşımacılık ağımızda bu şubeye ait lokasyon ve iletişim bilgilerini inceleyebilirsiniz.
          </p>
        </div>
      </section>

      <SectionReveal className="px-6 py-[4.75rem] lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-12">
          {branch.gallery?.length ? (
            <BranchGallery images={branch.gallery} name={branch.name} />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-brand-elevated shadow-soft">
              <img src={branch.image} alt={branch.name} className="h-full min-h-[280px] w-full object-cover" />
            </div>
          )}

          <div className="rounded-2xl border border-slate-200/90 bg-brand-elevated p-8 shadow-soft">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-brand-foreground">Şube bilgileri</h2>

            <div className="mt-8 space-y-7 text-brand-foreground/90">
              <div>
                <p className="text-xs font-semibold tracking-tight text-brand-accent">Hizmet bölgeleri</p>
                <p className="mt-2 leading-[1.7] text-brand-muted">{branch.regions}</p>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-tight text-brand-accent">Telefonlar</p>
                <ul className="mt-2 space-y-1.5 text-brand-muted">
                  {branch.phones.map((phone) => (
                    <li key={phone}>{phone}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-tight text-brand-accent">Adres</p>
                <p className="mt-2 leading-[1.7] text-brand-muted">{branch.address}</p>
              </div>

              {branch.contacts.length > 0 ? (
                <div>
                  <p className="text-xs font-semibold tracking-tight text-brand-accent">Sorumlu personel</p>
                  <ul className="mt-2 space-y-1.5 text-brand-muted">
                    {branch.contacts.map((contact) => (
                      <li key={contact.name}>
                        {contact.name} — {contact.phone}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <Link
              to="/services"
              className="mt-10 inline-flex rounded-xl bg-gradient-to-br from-brand-accent-soft to-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition duration-200 hover:scale-[1.03] hover:shadow-premium"
            >
              Tüm şubelere dön
            </Link>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="bg-brand-light px-6 pb-[4.75rem] lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-tight text-brand-primary">Şube konumu</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-brand-foreground md:text-4xl md:leading-snug">
            {branch.name} harita konumu
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-muted">
            Bu haritada yalnızca seçtiğiniz şubenin lokasyonu gösterilmektedir.
          </p>
          <div className="mt-10">
            <BranchLocationMap branch={branch} />
          </div>
        </div>
      </SectionReveal>
    </div>
  )
}

export default BranchDetail
