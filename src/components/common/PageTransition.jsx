import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'

const PageTransition = ({ children }) => {
  const transitionRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const panels = transitionRef.current.querySelectorAll('.transition-panel')
    
    // Entrance animation
    gsap.fromTo(
      panels,
      {
        scaleY: 1,
      },
      {
        scaleY: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.inOut',
        transformOrigin: 'bottom',
      }
    )
  }, [location.pathname])

  return (
    <>
      <div
        ref={transitionRef}
        className='fixed inset-0 z-50 pointer-events-none flex'
      >
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className='transition-panel flex-1 bg-gradient-to-b from-primary-600 to-primary-900 scale-y-0'
          />
        ))}
      </div>
      {children}
    </>
  )
}

export default PageTransition