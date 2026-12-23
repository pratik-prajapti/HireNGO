import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import JobDirectory from './pages/JobDirectory'
import JobDetails from './pages/JobDetails'
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/privacy' element={<Privacy />} />
          <Route path='/jobs' element={<JobDirectory />} />
          <Route path='/jobs/:id' element={<JobDetails />} /> 
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
export default App
