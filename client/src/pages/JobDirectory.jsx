
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react'

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '')

const initialFilters = {
  search: '',
  cause: '',
  city: '',
  jobType: '',
}

const JobDirectory = () => {
  const [searchParams] = useSearchParams()

  const [filters, setFilters] = useState(() => ({
    search: searchParams.get('search') || '',
    cause: searchParams.get('cause') || '',
    city: searchParams.get('city') || '',
    jobType: searchParams.get('jobType') || '',
  }))

  const [appliedFilters, setAppliedFilters] = useState(filters)
  const [jobs, setJobs] = useState([])
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalJobs: 0,
    pageSize: 10,
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filterError, setFilterError] = useState('')

  // Fetch jobs whenever filters or page changes
  useEffect(() => {
    const controller = new AbortController()

    const fetchJobs = async () => {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams({
          page: String(page),
          limit: '10',
        })

        Object.entries(appliedFilters).forEach(([key, value]) => {
          const trimmedValue = value.trim()

          if (trimmedValue) {
            params.set(key, trimmedValue)
          }
        })

        const response = await fetch(
          `${API_URL}/api/jobs?${params.toString()}`,
          {
            method: 'GET',
            headers: {
              Accept: 'application/json',
            },
            signal: controller.signal,
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load jobs.')
        }

        if (!Array.isArray(result.data) || !result.pagination) {
          throw new Error('Invalid server response.')
        }

        setJobs(result.data)
        setPagination(result.pagination)
      } catch (err) {
        if (err.name === 'AbortError') return

        setJobs([])
        setPagination({
          currentPage: 1,
          totalPages: 0,
          totalJobs: 0,
          pageSize: 10,
        })
        setError(err.message || 'Something went wrong. Please try again.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchJobs()

    return () => controller.abort()
  }, [page, appliedFilters])

  const handleFilterChange = (e) => {
    const { name, value } = e.target

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }))

    setFilterError('')
  }

  const handleApplyFilters = (e) => {
    e.preventDefault()

    const search = filters.search.trim()

    if (search.length === 1) {
      setFilterError('Search must contain at least 2 characters.')
      return
    }

    if (
      search.length > 50 ||
      filters.cause.trim().length > 50 ||
      filters.city.trim().length > 50
    ) {
      setFilterError('Filter values cannot exceed 50 characters.')
      return
    }

    setFilterError('')
    setPage(1)

    setAppliedFilters({
      search,
      cause: filters.cause.trim(),
      city: filters.city.trim(),
      jobType: filters.jobType,
    })
  }

  const handleClearFilters = () => {
    setFilters(initialFilters)
    setAppliedFilters(initialFilters)
    setFilterError('')
    setPage(1)
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <section className='min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>

        {/* Page Heading */}
        <div className='mb-10 text-center'>
          <h1 className='text-3xl font-extrabold text-gray-900 sm:text-4xl'>
            Find Meaningful Jobs
          </h1>

          <p className='mt-3 text-gray-600'>
            Discover opportunities and make a positive impact.
          </p>
        </div>

        <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-4'>

          {/* Filter Sidebar */}
          <aside className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-1'>
            <div className='mb-6 flex items-center justify-between'>
              <h2 className='flex items-center gap-2 text-lg font-bold text-gray-900'>
                <Filter size={20} className='text-emerald-600' />
                Filters
              </h2>

              <button
                type='button'
                onClick={handleClearFilters}
                className='text-sm font-semibold text-emerald-600 hover:text-emerald-700'
              >
                Clear All
              </button>
            </div>

            <form onSubmit={handleApplyFilters} className='space-y-5'>

              {/* Search */}
              <div>
                <label
                  htmlFor='filter-search'
                  className='mb-2 block text-sm font-semibold text-gray-700'
                >
                  Job Title
                </label>

                <input
                  id='filter-search'
                  name='search'
                  type='search'
                  value={filters.search}
                  onChange={handleFilterChange}
                  maxLength={50}
                  placeholder='Search job title'
                  className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
                />
              </div>

              {/* Cause */}
              <div>
                <label
                  htmlFor='filter-cause'
                  className='mb-2 block text-sm font-semibold text-gray-700'
                >
                  Cause
                </label>

                <input
                  id='filter-cause'
                  name='cause'
                  type='text'
                  value={filters.cause}
                  onChange={handleFilterChange}
                  maxLength={50}
                  placeholder='e.g. Education'
                  className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
                />
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor='filter-city'
                  className='mb-2 block text-sm font-semibold text-gray-700'
                >
                  City
                </label>

                <input
                  id='filter-city'
                  name='city'
                  type='text'
                  value={filters.city}
                  onChange={handleFilterChange}
                  maxLength={50}
                  placeholder='e.g. Ahmedabad'
                  className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
                />
              </div>

              {/* Job Type */}
              <div>
                <label
                  htmlFor='filter-jobType'
                  className='mb-2 block text-sm font-semibold text-gray-700'
                >
                  Job Type
                </label>

                <select
                  id='filter-jobType'
                  name='jobType'
                  value={filters.jobType}
                  onChange={handleFilterChange}
                  className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
                >
                  <option value=''>All Job Types</option>
                  <option value='Full-time'>Full-time</option>
                  <option value='Part-time'>Part-time</option>
                  <option value='Internship'>Internship</option>
                  <option value='Volunteer'>Volunteer</option>
                </select>
              </div>

              {filterError && (
                <p className='text-sm text-red-600' role='alert'>
                  {filterError}
                </p>
              )}

              <button
                type='submit'
                className='w-full rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2'
              >
                Apply Filters
              </button>
            </form>
          </aside>

          {/* Job Listings */}
          <div className='lg:col-span-3'>

            <div className='mb-5 flex items-center justify-between'>
              <h2 className='text-lg font-bold text-gray-900'>
                Available Opportunities
              </h2>

              {!loading && !error && (
                <p className='text-sm text-gray-500'>
                  {pagination.totalJobs} jobs found
                </p>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div className='rounded-xl border border-gray-200 bg-white p-10 text-center'>
                <p className='font-medium text-emerald-700'>
                  Loading opportunities...
                </p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className='rounded-xl border border-red-200 bg-red-50 p-6 text-center'>
                <p className='font-semibold text-red-700'>{error}</p>

                <button
                  type='button'
                  onClick={() => setPage((previous) => previous)}
                  className='mt-3 font-semibold text-emerald-700 hover:underline'
                >
                  Please check your connection and try again.
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && jobs.length === 0 && (
              <div className='rounded-xl border border-gray-200 bg-white p-10 text-center'>
                <Search size={36} className='mx-auto text-gray-400' />

                <h3 className='mt-4 text-lg font-bold text-gray-900'>
                  No Jobs Found
                </h3>

                <p className='mt-2 text-sm text-gray-500'>
                  Try changing your search or filters.
                </p>

                <button
                  type='button'
                  onClick={handleClearFilters}
                  className='mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700'
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Job Cards */}
            {!loading && !error && jobs.length > 0 && (
              <div className='space-y-5'>
                {jobs.map((job) => (
                  <article
                    key={job._id}
                    className='rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md sm:p-6'
                  >
                    <div className='flex flex-col justify-between gap-4 sm:flex-row'>
                      <div className='min-w-0 flex-1'>
                        <h3 className='text-xl font-bold text-gray-900'>
                          <Link
                            to={`/jobs/${job._id}`}
                            className='hover:text-emerald-700 focus:outline-none focus:underline'
                          >
                            {job.title}
                          </Link>
                        </h3>

                        <p className='mt-2 flex items-center gap-2 text-sm text-gray-600'>
                          <Building2 size={16} className='shrink-0' />
                          {job.organization}
                        </p>

                        <div className='mt-4 flex flex-wrap gap-4 text-sm text-gray-500'>
                          <span className='flex items-center gap-1.5'>
                            <MapPin size={16} />
                            {job.city}
                          </span>

                          <span className='flex items-center gap-1.5'>
                            <BriefcaseBusiness size={16} />
                            {job.jobType}
                          </span>
                        </div>

                        <p className='mt-4 text-sm font-medium text-emerald-700'>
                          {job.cause}
                        </p>

                        <p className='mt-3 line-clamp-3 text-sm leading-6 text-gray-600'>
                          {job.description}
                        </p>
                      </div>

                      <div className='flex shrink-0 items-start sm:justify-end'>
                        <Link
                          to={`/jobs/${job._id}`}
                          className='inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700'
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && !error && pagination.totalPages > 1 && (
              <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
                <button
                  type='button'
                  disabled={page === 1}
                  onClick={() => handlePageChange(page - 1)}
                  className='flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40'
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <span className='text-sm font-medium text-gray-600'>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <button
                  type='button'
                  disabled={page >= pagination.totalPages}
                  onClick={() => handlePageChange(page + 1)}
                  className='flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40'
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default JobDirectory
