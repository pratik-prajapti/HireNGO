import mongoose from 'mongoose'
const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required.'],
      trim: true,
      maxlength: [100, 'Job title cannot exceed 100 characters.'],
    },
    organization: {
      type: String,
      required: [true, 'Organization name is required.'],
      trim: true,
      maxlength: 100,
    },
    cause: {
      type: String,
      required: [true, 'Job cause is required.'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required.'],
      trim: true,
    },
    jobType: {
      type: String,
      required: [true, 'Job type is required.'],
      enum: ['Full-time', 'Part-time', 'Internship', 'Volunteer'],
    },
    description: {
      type: String,
      required: [true, 'Job description is required.'],
      trim: true,
    },
    responsibilities: {
      type: [String],
      required: [true, 'Job responsibilities are required.'],
      validate: {
        validator: (items) => items.length > 0,
        message: 'At least one responsibility is required.',
      },
    },
    organizationInfo: {
      type: String,
      required: [true, 'Organization information is required.'],
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
applicationUrl: {
  type: String,
  trim: true,
  validate: {
    validator: (value) => {
      if (!value) return true
      try {
        const url = new URL(value)
        return ['http:', 'https:'].includes(url.protocol)
      } catch {
        return false
      }
    },
    message: 'Please provide a valid HTTP or HTTPS application URL.',
  },},
  },
  {
    timestamps: true,
  }
)
const Job = mongoose.model('Job', jobSchema)
export default Job
