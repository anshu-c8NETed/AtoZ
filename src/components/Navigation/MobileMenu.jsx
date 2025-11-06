import { useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useMenu } from '../../context/MenuContext'

const MobileMenu = () => {
  const menuRef = useRef(null)
  const overlayRef = useRef(null)
  const { isMenuOpen, closeMenu } = useMenu()
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  useEffect(() => {
    closeMenu()
  }, [location.pathname])

  useGSAP(() => {
    if (isMenuOpen) {
      // Open animation
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3,
      })

      gsap.to(menuRef.current, {
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
      })

      gsap.from('.mobile-menu-item', {
        x: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.2,
      })
    } else {
      // Close animation
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
      })

      gsap.to(menuRef.current, {
        x: '100%',
        duration: 0.5,
        ease: 'power3.in',
      })
    }
  }, [isMenuOpen])

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={closeMenu}
        className='fixed inset-0 bg-black/80 backdrop-blur-sm z-40 opacity-0 pointer-events-none lg:hidden'
      />

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className='fixed top-0 right-0 h-full w-4/5 max-w-sm bg-dark-800 z-50 transform translate-x-full lg:hidden'
      >
        <div className='flex flex-col h-full p-8'>
          {/* Logo */}
          <div className='flex items-center justify-between mb-12'>
            <h2 className='text-2xl font-display font-bold text-gradient'>
              AtoZ
            </h2>
            <button
              onClick={closeMenu}
              className='w-10 h-10 flex items-center justify-center'
              aria-label='Close menu'
            >
              <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className='flex-1'>
            <ul className='space-y-6'>
              {navLinks.map((link, index) => (
                <li key={index} className='mobile-menu-item'>
                  <Link
                    to={link.path}
                    className={`block text-2xl font-display font-semibold transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'text-primary-400'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className='mobile-menu-item mt-auto'>
            <div className='flex items-center space-x-4 mb-6'>
              <a
                href='#'
                className='w-10 h-10 flex items-center justify-center rounded-full glass-effect hover:bg-primary-500 transition-all duration-300'
                aria-label='Instagram'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/>
                </svg>
              </a>
              <a
                href='#'
                className='w-10 h-10 flex items-center justify-center rounded-full glass-effect hover:bg-primary-500 transition-all duration-300'
                aria-label='Twitter'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'/>
                </svg>
              </a>
              <a
                href='#'
                className='w-10 h-10 flex items-center justify-center rounded-full glass-effect hover:bg-primary-500 transition-all duration-300'
                aria-label='LinkedIn'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'/>
                </svg>
              </a>
            </div>

            {/* Contact Info */}
            <div className='space-y-2 text-sm text-gray-400'>
              <p>contact@atoz-studio.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MobileMenu