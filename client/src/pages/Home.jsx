import { ArrowRight, HeartHandshake, Search } from 'lucide-react'
import React, { use, useState } from 'react'
import ImpactMetrics from '../Components/ImpactMetrix'
import PartnerCarousel from '../Components/PartnerCarousel'
const Home = () => {
  const [search, setSearch] = useState('')
  const [selectedcategory, setSelectedcategory] = useState('All')
  const [error, seterror] = useState('')
  const [searchMessage, setsearchMessage] = useState('')
  const categories =[
    'All',
    'Education',
    'Healthcar',
    'Environment',
    'community',
  ]
  const handelSearch =(e) =>{
    e.preventDefult()
    seterror('')
    setsearchMessage('')
  if(search.trim()){
    seterror('please enter a Job title')
    return
  }
  if(search.trim().length<2){
    seterror('please enter at least 2 charecters')
    return
  }
  setsearchMessage(`search requiest:"${search.trim()}"in ${selectedcategory}`)
  }
  const handelCategory = (category)=>{
    setSelectedcategory(category)
    seterror('')
    setsearchMessage('')
  }
  return (
    <>
      <section className='overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28'>
          <div>
            <div className='mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700'>
                <HeartHandshake size={18} /> Connecting People with Purpose
            </div>
            <h1 className='text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl'>
              Make your Career <span className='block text-emerald-600'>Meaningful</span>Make an Impact 
            </h1>
            <p className='mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg'>
               Discover opportunities with organizations that
            are creating positive change. Find meaningful
            work and make a difference in communities.
            </p>
            <form onSubmit={handelSearch} noValidate className='mt-9'>
              <label className='mb-2 block text-sm font-semibold text-gray-800'>Search opportunities</label>
              <div className='flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-lg shadow-emerald-900/5 sm:flex-row'>
                <div className='flex flex-1 items-center gap-3 p-3'>
                    <Search className='shrink-0 text-gray-400' size={22} />
                      <input id='job-search' type='search' value={search} onChange={(e)=>{
                        setSearch(e.target.value)
                        seterror('')
                        setsearchMessage('')
                      }} 
                      placeholder='Enter Job title' maxLength={50} className='w-full min-w-0 bg-transparent py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400'
                      aria-invalid={Boolean(error)} aria-describedby='search-feedback'/>
                </div>
                <button type='submit' className='flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2'>
                      Search <ArrowRight size={18}/></button>
              </div>
              <div id='serach-feedback ' aria-live='polite' className='mt-2 text-sm'>
                        {error &&(<p className='text-red-600'>{error}</p>)}
                        {searchMessage &&(<p className='text-emerald-700'>{searchMessage}</p>)}
              </div>
            </form>
            <div className='mt-6'>
              <p className='mb-3 text-sm font-semibold text-gray-700'> Popular Categories</p>
                      <div className=' flex flex-wrap gap-2'>
                        {categories.map((category)=>(
                          <button key={category} type='button' onClick={()=>handelCategory(category)}
                          aria-pressed={selectedcategory === category}
                          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${selectedcategory === category
                          ?'border-emerald-600 bg-emerald-600 text-white':'border-gray-200 bg-white text-gray-600 hover:border-emerald-500 hover:text-emerald-700'}`}>
                              {category}
                          </button>
                        ))}
                      </div> 
            </div>
          </div>
            <div className='relative mx-auto w-full max-w-lg'>
              <div className='absolute -left-5 top-10 h-32 w-32 rounded-full bg-emerald-200/50 blur-2xl'/>
                <div className='absolute -right-5 bottom-5 h-40 w-40 rounded-full bg-emerald-200/50 blur-2xl'/>
          <div className='relative rounded-3xl border border-emerald-100 bg-white p-8 shadow-2xl shadow-emerald-900/10 sm:p-12'>
          <div className='mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-emerald-700'>
            <HeartHandshake size={55} strokeWidth={1.5}/>
          </div>
                        <h2 className='mt-8 text-center text-2xl font-bold text-gray-900'>Work With Purpose</h2>
                        <p className='mt-3 text-center leading-7 text-gray-600'>connect Your skills, passion, and exerience with organization working towards a better future.</p>
                        <div className='mt-8 grid grid-cols-2 gap-4'>
                          <div className='rounded-2xl bg-emerald-50 p-4 text-center'>
                            <p className='text-lg font-bold text-emerald-700'>Purpose</p>
                              <p className='mt-1 text-xs text-gray-600'>Meaningful Work</p>
                          </div>
                            <div className='rounded-2xl bg-teal-50 p-4 text-center'>
                            <p className='text-lg font-bold text-teal-700'>Impact</p>
                              <p className='mt-1 text-xs text-gray-600'>Positive Change</p>
                          </div>
                  </div>
          </div>
       </div>
   </div>
      </section>
      <ImpactMetrics/>
      <PartnerCarousel/>
    </>
  )
}
export default Home