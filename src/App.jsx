import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navigation/Navbar'
import MobileMenu from './components/Navigation/MobileMenu'
import Cursor from './components/Common/Cursor'
import PageTransition from './components/Common/PageTransition'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Common/Footer'

const App = () => {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className='relative overflow-x-hidden'>
      <Cursor />
      <Navbar />
      <MobileMenu />
      
      <PageTransition>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/services' element={<Services />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </PageTransition>

      <Footer />
    </div>
  )
}

export default App