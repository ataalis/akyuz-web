import { Link } from 'react-router-dom'
import BrandName from '../components/BrandName'
import AkyuzStats from '../components/AkyuzStats'
import BranchesMap from '../components/BranchesMap'
import SectionReveal from '../components/SectionReveal'

const services = [
  {
    title: 'Karayolu taşımacılığı',
    description:
      'Modern filo ve deneyimli ekibimizle Çanakkale ve Edremit Körfez mevkilerinde güvenilir tır taşımacılığı, planlı operasyon ve zamanında teslimat.',
  },
]

const MAIL_TEKLIF =
  'mailto:gencakyuz@hotmail.com?subject=' + encodeURIComponent('Teklif talebi — AKYÜZ Lojistik')

function Home() {
  return (
    <div>
      <section className="relative flex min-h-[min(92vh,960px)] flex-col justify-end overflow-hidden px-6 pb-16 pt-[6.25rem] text-white lg:px-10 lg:pb-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-truck.jpg')" }}
          aria-hidden
        />
        {/* Okunabilirlik: solda güçlü koyu, sağa doğru açılan siyah overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[rgba(0,0,0,0.65)] to-[rgba(0,0,0,0.2)]"
          aria-hidden
        />

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-[380px] lg:max-w-[32%] lg:pb-2">
            <p className="text-sm font-semibold tracking-tight text-white/95 [text-shadow:0_1px_16px_rgba(0,0,0,0.45)]">
              Lojistik ve karayolu taşımacılığı
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#ffffff] [text-shadow:0_2px_20px_rgba(0,0,0,0.45)] md:text-5xl md:leading-[1.1]">
              <span className="block font-semibold">
                <BrandName className="text-brand-accent-soft drop-shadow-[0_0_26px_rgba(148,163,255,0.55)] md:drop-shadow-[0_0_32px_rgba(148,163,255,0.6)]" />{' '}
                ile
              </span>
              <span className="mt-2 block text-[1.15em] font-bold leading-[1.12] tracking-[-0.035em] text-[#ffffff] md:text-[1.08em]">
                Yükünüz güvende,
                <br />
                yolunuz açık
              </span>
            </h1>
            <p className="mt-8 max-w-[600px] text-base leading-[1.78] text-[rgba(255,255,255,0.8)] [text-shadow:0_1px_18px_rgba(0,0,0,0.4)] md:text-lg md:leading-[1.75]">
              Modern filo ve deneyimli ekibimizle Çanakkale ve Edremit Körfez mevkilerinde güvenilir tır
              taşımacılığı ve uçtan uca lojistik çözümleri sunuyoruz.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={MAIL_TEKLIF}
                className="inline-flex rounded-xl bg-gradient-to-br from-brand-accent-soft to-brand-primary px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-[1.025] hover:shadow-premium"
              >
                Teklif al
              </a>
              <Link
                to="/#hakkimizda"
                className="inline-flex rounded-xl border-2 border-white/40 bg-black/15 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_2px_16px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-black/25"
              >
                Bizi tanıyın
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionReveal className="bg-brand-dark px-6 py-[4.75rem] text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-sm font-semibold tracking-tight text-brand-accent-soft">
            Bir bakışta{' '}
            <BrandName className="text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]" />
          </p>
          <h2 className="mt-4 text-center text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl md:leading-snug">
            Operasyon gücümüzü sayılarla görün
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/72">
            Filo kapasitemiz ve tamamlanan teslimatlarımızla lojistik ağımızı her gün daha da büyütüyoruz.
          </p>
          <div className="mt-10">
            <AkyuzStats />
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="bg-brand-surface px-6 py-[4.75rem] lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-sm font-semibold tracking-tight text-brand-primary">Şubelerimiz haritada</p>
          <h2 className="mt-4 text-center text-3xl font-semibold tracking-[-0.03em] text-brand-foreground md:text-4xl md:leading-snug">
            Türkiye genelinde şube lokasyonlarımız
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-brand-muted">
            Haritada şubeye tıklayarak adres, telefon ve detay bilgilerine ulaşabilirsiniz.
          </p>
          <div className="mt-10">
            <BranchesMap />
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="bg-brand-light px-6 py-[4.75rem] lg:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-brand-foreground md:text-4xl md:leading-tight">
            Hizmetlerimiz
          </h2>
          <div className="mx-auto mt-10 max-w-2xl space-y-5">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-slate-200/80 bg-brand-elevated p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-slate-200 hover:shadow-premium"
              >
                <h3 className="text-xl font-semibold tracking-tight text-brand-foreground">{service.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-[1.7] text-brand-muted">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="hakkimizda" className="bg-brand-surface px-6 py-[4.75rem] lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:gap-14 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-tight text-brand-primary">
              <BrandName /> hakkında
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-brand-foreground md:text-4xl md:leading-tight">
              Tekliften teslimata net ve güvenilir süreç
            </h2>
            <p className="mt-5 leading-[1.7] text-brand-muted">
              <BrandName className="text-brand-primary" />
              {'\u2019'}de süreç tek çağrıdan başlar; yük bilgisi alınır, uygun teklif hazırlanır, operasyon planlanır ve
              teslimat adım adım takip edilir. Tüm taşımalarımız kara yolu odaklı ve zamanında tamamlanacak şekilde
              yönetilir.
            </p>
          </div>
          <div className="flex min-h-[20rem] flex-col rounded-2xl bg-gradient-to-br from-brand-dark to-brand-primary-soft p-8 text-white shadow-premium-lg">
            <p className="text-sm font-semibold tracking-tight text-brand-accent-soft">
              Neden <BrandName className="text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.25)]" />?
            </p>
            <p className="mt-6 text-xl font-medium leading-snug tracking-[-0.02em] text-white/95 md:text-[1.375rem]">
              Güvenilir ekip, planlı operasyon ve tutarlı hizmet kalitesiyle her yüke aynı özeni gösteriyoruz.
            </p>
            <Link
              to="/services"
              className="mt-9 inline-flex w-fit items-center gap-2 rounded-xl border border-white/22 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:border-white/40 hover:bg-white/15"
            >
              Şubelerimiz
              <span aria-hidden className="text-lg leading-none">
                →
              </span>
            </Link>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="bg-brand-dark px-6 py-[4.25rem] text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] px-8 py-10 text-center backdrop-blur-md shadow-soft md:flex-row md:text-left md:rounded-3xl md:px-10 md:py-12">
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white md:text-3xl">
            Projenizi birlikte hayata geçirelim
          </h3>
        </div>
      </SectionReveal>
    </div>
  )
}

export default Home
