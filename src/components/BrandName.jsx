/** Sitede marka adının tutarlı ve vurgulu gösterimi (büyük harf AKYÜZ). */
export default function BrandName({ className = 'text-brand-primary' }) {
  return (
    <span lang="tr" className={`inline font-black tracking-[0.065em] ${className}`.trim()}>
      AKYÜZ
    </span>
  )
}
