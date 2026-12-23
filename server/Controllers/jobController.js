import mongoose from 'mongoose'
import Job from '../models/Job.js'
export const getJobs = async (req, res, next) => {
  try {
    const {
  search,
  cause,
  city,
  jobType,
  page = 1,
  limit = 10,
} = req.query
    const pageNumber = Number(page)
    const pageSize = Number(limit)
    if (
      !Number.isInteger(pageNumber) ||
      !Number.isInteger(pageSize) ||
      pageNumber < 1 ||
      pageSize < 1 ||
      pageSize > 50
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid pagination values.',
      })
    }
    if (search !== undefined) {
  if (
    typeof search !== 'string' ||
    search.trim().length < 2 ||
    search.trim().length > 50
  ) {
    return res.status(400).json({
      success: false,
      message: 'Search must contain between 2 and 50 characters.',
    })
  }
}
    const filter = { isActive: true }
    if (search) {
  filter.title = {
    $regex: escapeRegex(search.trim()),
    $options: 'i',
  }
}
    if (cause) {
      filter.cause = {
        $regex: `^${escapeRegex(cause.trim())}$`,
        $options: 'i',
      }
    }
    if (city) {
      filter.city = {
        $regex: `^${escapeRegex(city.trim())}$`,
        $options: 'i',
      }
    }
    const allowedJobTypes = [
      'Full-time',
      'Part-time',
      'Internship',
      'Volunteer',
    ]
    if (jobType) {
      if (!allowedJobTypes.includes(jobType)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid job type.',
        })
      }
      filter.jobType = jobType
    }
    const skip = (pageNumber - 1) * pageSize
    const [jobs, totalJobs] = await Promise.all([
      Job.find(filter)
        .select(
          'title organization cause city jobType description createdAt'
        )
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(pageSize)
        .lean(),

      Job.countDocuments(filter),
    ])
    return res.status(200).json({
      success: true,
      data: jobs,
      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(totalJobs / pageSize),
        totalJobs,
        pageSize,
      },
    })
  } catch (error) {
    next(error)
  }
}
export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID.',
      })
    }
    const job = await Job.findOne({
      _id: id,
      isActive: true,
    }).lean()
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found.',
      })
    }
    return res.status(200).json({
      success: true,
      data: job,
    })
  } catch (error) {
    next(error)
  }
}
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
