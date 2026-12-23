
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Building2,
  Share2,
  ExternalLink,
} from 'lucide-react'

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '')

const JobDetails = () => {
  const { id } = useParams()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchJob = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `${API_URL}/api/jobs/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        )

        const result = await response.json()

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to load job details.')
        }

        setJob(result.data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchJob()

    return () => controller.abort()
  }, [id])

  const handleShare = async () => {
    const shareData = {
      title: job.title,
      text: `Check out this job opportunity at ${job.organization}.`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(window.location.href)
        alert('Job link copied successfully!')
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-600">Loading job details...</p>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-red-600 text-center">
          {error || 'Job not found.'}
        </p>
        <Link to="/jobs" className="text-blue-600 hover:underline">
          Back to Jobs
        </Link>
      </div>
    )
  }

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">

        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10">

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

            <div>
              <span className="inline-block bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full mb-4">
                {job.cause}
              </span>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {job.title}
              </h1>

              <p className="text-gray-600 mt-2 flex items-center gap-2">
                <Building2 size={18} />
                {job.organization}
              </p>

              <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {job.city}
                </span>

                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={17} />
                  {job.jobType}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-5 py-3 hover:bg-gray-50"
            >
              <Share2 size={18} />
              Share
            </button>

          </div>

          <hr className="my-8 border-gray-200" />

          <div className="space-y-8">

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Job Description
              </h2>
              <p className="text-gray-600 leading-7 whitespace-pre-line">
                {job.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Responsibilities
              </h2>

              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                About the Organization
              </h2>

              <p className="text-gray-600 leading-7 whitespace-pre-line">
                {job.organizationInfo}
              </p>
            </div>

          </div>

          <hr className="my-8 border-gray-200" />

          <div className="flex flex-col sm:flex-row gap-4">

            
<a
  href={job.applicationUrl || undefined}
  target="_blank"
  rel="noopener noreferrer"
  aria-disabled={!job.applicationUrl}
  onClick={(event) => {
    if (!job.applicationUrl) event.preventDefault()
  }}
  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium text-white ${
    job.applicationUrl
      ? 'bg-blue-600 hover:bg-blue-700'
      : 'bg-gray-400 cursor-not-allowed'
  }`}
>
  Apply Now
  <ExternalLink size={18} />
</a>
            <button
              type="button"
              onClick={handleShare}
              className="flex-1 border border-gray-300 rounded-lg px-6 py-3 font-medium hover:bg-gray-50"
            >
              Share Job
            </button>

          </div>

        </div>
      </div>
    </section>
  )
}

export default JobDetails
