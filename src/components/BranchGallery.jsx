import { useState } from 'react'

function BranchGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images?.length) {
    return null
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-brand-elevated shadow-soft">
        <img
          src={images[activeIndex]}
          alt={`${name} fotoğraf ${activeIndex + 1}`}
          className="h-full max-h-[460px] min-h-[280px] w-full object-cover"
        />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((src, index) => {
          const isActive = index === activeIndex
          return (
            <button
              type="button"
              key={src}
              onClick={() => setActiveIndex(index)}
              aria-label={`${name} fotoğraf ${index + 1} görüntüle`}
              aria-current={isActive}
              className={`overflow-hidden rounded-xl border transition duration-200 ${
                isActive
                  ? 'border-brand-primary ring-2 ring-brand-primary/40'
                  : 'border-slate-200/90 hover:border-brand-primary/60'
              }`}
            >
              <img
                src={src}
                alt={`${name} küçük fotoğraf ${index + 1}`}
                loading="lazy"
                className={`h-16 w-full object-cover transition duration-200 sm:h-20 ${
                  isActive ? '' : 'opacity-80 hover:opacity-100'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default BranchGallery
