import { useEffect, useRef, useState } from 'react'
import { Building2, BriefcaseBusiness, Users } from 'lucide-react'
const metrics = [
  { label: 'NGOs Joined',
    value: 500,
    suffix: '+',
    icon: Building2,
  },
  { label: 'Jobs Posted',
    value: 1200,
    suffix: '+',
    icon: BriefcaseBusiness,
  },
  {  label: 'Volunteers Placed',
    value: 2500,
    suffix: '+',
    icon: Users,
  },
]
const ImpactMetrics = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState(metrics.map(() => 0))
  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        } },
      { threshold: 0.2 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!isVisible) return
    const duration = 1500
    let animationFrame
    const startTime = performance.now()
    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      )
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCounts(
        metrics.map((metric) =>
          Math.floor(metric.value * easedProgress)
        )
      )
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } }
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible])
  return (
    <section ref={sectionRef} className="bg-emerald-700 px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200"> Our Impact </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl"> Making a Difference Together  </h2>
          <p className="mx-auto mt-4 max-w-2xl text-emerald-100">
            Every connection creates an opportunity to build
            stronger communities and a better future.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={metric.label} className="rounded-2xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-white/15">
                  <Icon size={28} />
                </div>
                <p className="mt-6 text-4xl font-extrabold sm:text-5xl">
                  {counts[index].toLocaleString('en-IN')}
                  {metric.suffix}
                </p>
                <h3 className="mt-3 font-medium text-emerald-100">
                  {metric.label}
                </h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export default ImpactMetrics