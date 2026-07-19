import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { name: 'Ana sayfa', to: '/' },
  { name: 'Şubeler', to: '/services' },
]

const MAIL_HREF =
  'mailto:gencakyuz@hotmail.com?subject=' + encodeURIComponent('İletişim — AKYÜZ Lojistik')

const WA_HREF = 'https://wa.me/905304251863'

function Navbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  /** Okunabilirlik: sürekli kontrastlı bar — rgba(0,0,0,0.4) + blur */
  const navBarStyle = {
    backdropFilter: 'blur(16px) saturate(1.2)',
    WebkitBackdropFilter: 'blur(16px) saturate(1.2)',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.25)] transition-shadow duration-300 ease-smooth" style={navBarStyle}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          className="group flex min-w-0 flex-1 items-center gap-2 outline-none ring-brand-accent/35 focus-visible:rounded-lg focus-visible:ring-2 md:max-w-[min(100%,30rem)] md:flex-initial md:gap-3 lg:max-w-[34rem]"
          aria-label="AKYÜZ NAKLİYAT AMBARI TİCARET LTD. ŞTİ ana sayfa"
        >
          <img
            src="/logo-akyuz.png"
            alt=""
            width={44}
            height={44}
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-full bg-white/95 object-contain object-center p-[3px] shadow-[0_2px_12px_rgba(0,0,0,0.35)] ring-1 ring-white/25 md:h-11 md:w-11"
            aria-hidden
          />
          <span className="min-w-0 text-left text-[0.65rem] font-bold leading-snug tracking-tight text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.75)] sm:text-[0.72rem] md:text-[0.8rem] lg:text-[0.875rem]">
            AKYÜZ NAKLİYAT AMBARI TİCARET LTD. ŞTİ
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className="group relative pb-1">
              {({ isActive }) => (
                <>
                  <span
                    className={`relative z-[1] text-[0.9375rem] font-medium tracking-normal text-white transition duration-200 group-hover:-translate-y-px ${
                      isActive ? 'font-semibold text-white' : 'text-white/90 group-hover:text-white'
                    }`}
                  >
                    {link.name}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-brand-accent-soft to-brand-accent transition-transform duration-300 ease-smooth origin-left ${
                      isActive ? 'scale-x-100' : 'origin-left scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* WhatsApp — masaüstü */}
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile ulaşın"
            className="hidden items-center justify-center rounded-xl bg-[#25D366]/20 p-2.5 text-[#25D366] transition-all duration-200 hover:scale-[1.06] hover:bg-[#25D366]/35 md:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
          {/* İletişime geç — masaüstü */}
          <a
            href={MAIL_HREF}
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-br from-brand-accent-soft/95 to-brand-primary px-5 py-2.5 text-[0.9375rem] font-semibold tracking-tight text-white shadow-soft transition-all duration-200 hover:scale-[1.03] hover:shadow-premium md:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden>
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            İletişime geç
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-white transition-colors hover:bg-white/12 md:hidden"
            aria-expanded={isOpen}
            aria-label="Menüyü aç veya kapat"
          >
            <span className="space-y-1.5">
              <span
                className={`block h-[2px] w-6 rounded-full bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[7px] rotate-45' : ''}`}
              />
              <span
                className={`block h-[2px] w-6 rounded-full bg-current transition duration-300 ${isOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-[2px] w-6 rounded-full bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-white/[0.08] transition-[max-height] duration-300 ease-in-out md:hidden ${
          isOpen ? 'max-h-[440px]' : 'max-h-0'
        }`}
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      >
        <div className="flex flex-col gap-1 px-6 py-5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              end={link.to === '/'}
              to={link.to}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-[0.9375rem] tracking-normal transition duration-200 ${
                  isActive ? 'bg-white/[0.14] font-semibold text-white' : 'font-medium text-white/90 hover:bg-white/[0.08] hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <a
            href={MAIL_HREF}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-brand-accent-soft/95 to-brand-primary px-4 py-3.5 text-center text-[0.9375rem] font-semibold text-white shadow-soft transition hover:opacity-[0.95]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden>
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            İletişime geç
          </a>
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/20 px-4 py-3.5 text-center text-[0.9375rem] font-semibold text-[#25D366] transition hover:bg-[#25D366]/30"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp ile ulaşın
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
