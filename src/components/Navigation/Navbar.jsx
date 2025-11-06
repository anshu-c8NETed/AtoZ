import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useMenu } from '../../context/MenuContext'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()
  const { isMenuOpen, toggleMenu } = useMenu()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5,
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect py-4' : 'py-6 bg-transparent'
      }`}
    >
      <div className='container-custom'>
        <div className='flex items-center justify-between'>
          {/* Logo */}
          <Link to='/' className='flex items-center group'>
            <div className='relative'>
              <h1 className='text-3xl lg:text-4xl font-display font-bold text-gradient group-hover:scale-110 transition-transform duration-300'>
                AtoZ
              </h1>
              <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 group-hover:w-full transition-all duration-300'></span>
            </div>
            <span className='ml-2 text-sm font-mono text-gray-400 hidden lg:block'>
              Animation Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className='hidden lg:flex items-center space-x-8'>
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className={`menu-item relative text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-primary-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className='hidden lg:block'>
            <Link
              to='/contact'
              className='btn-primary text-sm px-6 py-3'
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className='lg:hidden relative w-10 h-10 flex flex-col justify-center items-center group'
            aria-label='Toggle menu'
          >
            <span
              className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white rounded-full mt-1.5 transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white rounded-full mt-1.5 transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar