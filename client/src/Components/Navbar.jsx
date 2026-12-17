import React, { useState } from 'react'
import { Link,NavLink} from 'react-router-dom'
import {Menu,HeartHandshake,X} from 'lucide-react'
const Navbar = () => {
  const[isOpen ,setIsOpen] = useState(false)
  const navLinks = [
    {name: 'Home', path:'/'},
    {name: 'About Us' , path:'/about'},
  ]
  const closeMenu =()=>setIsOpen(false)
  return (
    <>
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <nav className='mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8'>
          <Link to="/" onClick={closeMenu} className='flex items-center gap-2'>
            <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white'>
                <HeartHandshake size={24} />
            </div>
            <span className='text-2xl font-bold tracking-tight text-gray-900'> Hire
              <span className='text-emerald-600'>NGO</span>
            </span>
          </Link>
          <div className=" hidden items-center gap-8 md:flex">
              {navLinks.map((link)=>(
                <NavLink Key={link.path} to = {link.path} className={({isActive})=>
                  `text-sm font-medium transition-colors ${
                    isActive?'text-emerald-600':'text-gray-600 hover:text-emerald-600'
                  }`
                }>
                  {link.name}
                </NavLink>
              ))}
          </div>
              <button type='button' onClick={()=>setIsOpen(!isOpen)}
                className='rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden' aria-label={isOpen ? 'Close navigation menu':'Open navigation menu'}
                aria-expanded={isOpen} aria-controls='mobile-navigation'>
                  {isOpen? <X size={25}/>:<Menu size={25}/>}
              </button>
        </nav>
        {isOpen && (
          <div id='mobile-navigation' className='border-t border-gray-100 bg-white px-5 py-4 md:hidden'>
            <div className='flex flex-col gap-4'>
                {navLinks.map((link)=>(
                  <NavLink key={link.path} to={link.path} onClick={closeMenu} className={({isActive})=>`text-sm font-medium 
                    ${isActive?'text-emerald-600':'text-gray-700 hover:text-emerald-600'}`}>
                      {link.name}
                      </NavLink>
                ))}
            </div>
          </div>
        )}
    </header>
    </>
  )
}
export default Navbar