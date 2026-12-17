import React from 'react'
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Users,
  Lightbulb,
  HandHeart,
  GraduationCap,
  Sprout,
  Building2,
} from 'lucide-react'
const coreValues = [
  {
    title: 'Integrity',
    description:'We believe in honesty, transparency, and responsible practices in everything we do.',
    icon: ShieldCheck,
  },
  {
    title: 'Inclusivity',
    description:'We promote equal opportunities and welcome people from all backgrounds.',
    icon: Users,
  },
  {
    title: 'Compassion',
    description: 'We encourage meaningful contributions that improve lives and strengthen communities.',
    icon: HeartHandshake,
  },
  {
    title: 'Innovation',
    description:'We embrace new ideas and solutions to make social impact more effective.',
    icon: Lightbulb,
  },
]
const advisoryBoard = [
  {
    role: 'Leadership & Governance',
    description:'Providing guidance for responsible organizational growth and decision-making.',
    icon: Building2,
  },
  {
    role: 'Community Development',
    description:'Supporting initiatives that create opportunities and strengthen communities.',
    icon: HandHeart,
  },
  {
    role: 'Education & Development',
    description:'Encouraging learning, skill development, and professional growth.',
    icon: GraduationCap,
  },
]
function About() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 px-6 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">  About HireNGO</span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Connecting People with
            <span className="block text-emerald-600"> Purpose and Opportunity </span>
          </h1>
          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            We aim to connect talented individuals with
            organizations working to create positive social
            change and build stronger communities.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Target size={30} />
          </div>
          <h2 className="mt-6 text-2xl font-bold text-gray-900">  Our Mission </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Our mission is to make meaningful employment and
            volunteering opportunities more accessible by
            connecting individuals with NGOs and social
            organizations that share their passion for
            positive change.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-700"><Eye size={30} /> </div>
          <h2 className="mt-6 text-2xl font-bold text-gray-900"> Our Vision </h2>
          <p className="mt-4 leading-8 text-gray-600">
            We envision a world where every individual can
            discover opportunities to contribute their skills,
            build meaningful careers, and participate in
            creating a better society.
          </p>
        </div>
      </section>
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">What Guides Us </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl"> Our Core Values </h2>
            <p className="mt-4 leading-7 text-gray-600">
              The principles that guide our work and
              shape our commitment to social impact.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700"> <Icon size={25} /> </div>
                  <h3 className="mt-5 text-xl font-bold text-gray-900">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600"> {value.description} </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600"> Expert Guidance</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">Our Advisory Board </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Our advisory board structure represents the
            different areas of expertise that support
            our organizational vision.
          </p>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {advisoryBoard.map((member) => {
            const Icon = member.icon
            return (
              <div key={member.role}className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <Icon size={36} strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">{member.role}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600"> {member.description}</p>
              </div>
            )
          })}
        </div>
      </section>
      <section className="bg-emerald-700 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Sprout className="mx-auto" size={38} />
          <h2 className="mt-5 text-3xl font-bold">Together, We Can Create Change</h2>
          <p className="mt-4 leading-7 text-emerald-100">
            Every opportunity matters. Every contribution
            makes a difference.
          </p>
        </div>
      </section>
    </div>
  )
}
export default About