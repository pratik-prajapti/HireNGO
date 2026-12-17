import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HeartHandshake,ArrowRight,Mail} from 'lucide-react'
import {FaFacebookF,FaInstagram,FaLinkedinIn,FaYoutube,} from 'react-icons/fa'
function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const handleSubscribe = (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setError('Please enter your email address.')
      return
    }
    if (trimmedEmail.length > 254) {
      setError('Email address is too long.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    setMessage('Email validated successfully. Newsletter subscription is not connected yet.')
    setEmail('')
  }
  const sitemap = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]
 const socialLinks = [
  { name: 'Facebook', url: '*', icon: FaFacebookF },
  { name: 'Instagram', url: '*', icon: FaInstagram },
  { name: 'LinkedIn', url: '*', icon: FaLinkedinIn },
  { name: 'YouTube', url: '*', icon: FaYoutube },
]
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <HeartHandshake size={25} />
            </div>
            <span className="text-2xl font-bold text-white"> Hire<span className="text-emerald-500">NGO</span> </span>
          </Link>
          <p className="mt-5 text-sm leading-7 text-gray-400"> Connecting passionate individuals withorganizations that create meaningful social impact and positive change. </p>
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-300 transition hover:bg-emerald-600 hover:text-white">
                  <Icon size={19} /> </a>
              )
            })}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white"> Quick Links </h3>
          <ul className="mt-6 space-y-4">
            {sitemap.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-sm text-gray-400 transition hover:text-emerald-400">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white"> Our Purpose</h3>
          <p className="mt-6 text-sm leading-7 text-gray-400">
            We aim to bridge the gap between talented
            individuals and social organizations by
            encouraging meaningful opportunities and
            community development.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white"> Newsletter </h3>
          <p className="mt-4 text-sm leading-7 text-gray-400">
            Stay updated with our latest news and
            opportunities.
          </p>
          <form onSubmit={handleSubscribe} noValidate className="mt-5">
            <label htmlFor="newsletter-email" className="mb-2 block text-sm font-medium text-gray-300">  Email Address </label>
            <div className="flex items-center gap-2 rounded-xl bg-gray-800 p-2">
              <Mail size={19} className="ml-2 shrink-0 text-gray-400" />
              <input id="newsletter-email"  type="email"  name="email" value={email} onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                  setMessage('')  }}
                placeholder="Enter your email" autoComplete="email" maxLength={254} aria-invalid={Boolean(error)}  aria-describedby="newsletter-feedback"
                className="w-full min-w-0 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-500"/>
              <button type="submit" aria-label="Submit newsletter email" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <ArrowRight size={20} />
              </button>
            </div>
          <div id="newsletter-feedback" aria-live="polite" className="mt-3 text-xs leading-5">
              {error && (<p className="text-red-400">{error}</p>)}
              {message && (<p className="text-emerald-400">{message}</p> )}
            </div>
          </form>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-gray-500 sm:flex-row">
          <p> © {new Date().getFullYear()} HireNGO. All rights reserved </p>
          <p>Connecting People. Creating Impact. </p>
        </div>
      </div>
    </footer>
  )}
export default Footer
