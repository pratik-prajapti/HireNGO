import React from 'react'
const partners = [
  { name: 'Helping Hands', short: 'HH' },
  { name: 'Green Earth', short: 'GE' },
  { name: 'Hope Foundation', short: 'HF' },
  { name: 'Care Connect', short: 'CC' },
  { name: 'Bright Future', short: 'BF' },
  { name: 'Save Nature', short: 'SN' },
]
export const PartnerCarousel = () => {
  return (
    <section className="overflow-hidden bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600"> Our Partners</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Together, We Create Impact </h2>
          <p className="mt-3 text-gray-500"> Working together with organizations that make a difference.</p>
        </div>
        <div className="partner-marquee" aria-label="NGO partner organizations">
          <div className="partner-track">
            {[...partners, ...partners].map((partner, index) => (
              <div key={`${partner.short}-${index}`}className="flex min-w-52 items-center justify-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-6 py-5"  aria-hidden={index >= partners.length} >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-bold text-emerald-700">
                  {partner.short}
                </div>
                <span className="whitespace-nowrap font-semibold text-gray-700">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default PartnerCarousel
