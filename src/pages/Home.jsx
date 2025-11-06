import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  const heroRef = useRef(null)
  const videoRef = useRef(null)

  useGSAP(() => {
    // Hero text animation
    gsap.from('.hero-title', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.5,
    })

    gsap.from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 1.2,
    })

    gsap.from('.hero-cta', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.5,
    })

    // Stats counter animation
    gsap.from('.stat-item', {
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Services cards animation
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    })

    // Showcase parallax
    gsap.to('.showcase-image', {
      scrollTrigger: {
        trigger: '.showcase-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      y: -100,
      ease: 'none',
    })
  }, [])

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '200+', label: 'Happy Clients' },
    { number: '50+', label: 'Awards Won' },
    { number: '15+', label: 'Years Experience' },
  ]

  const services = [
    {
      title: '2D Animation',
      description: 'Bringing characters and stories to life with fluid, expressive 2D animation.',
      icon: '🎨',
    },
    {
      title: '3D Animation',
      description: 'Creating immersive 3D worlds and characters with cutting-edge technology.',
      icon: '🎬',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic visual storytelling through stunning motion design and typography.',
      icon: '⚡',
    },
    {
      title: 'Visual Effects',
      description: 'Seamlessly blending reality and imagination with professional VFX.',
      icon: '✨',
    },
  ]

  return (
    <div className='overflow-hidden'>
      {/* Hero Section */}
      <section ref={heroRef} className='relative min-h-screen flex items-center justify-center overflow-hidden'>
        {/* Background Video */}
        <div className='absolute inset-0 z-0'>
          <div className='absolute inset-0 bg-gradient-to-b from-dark-900/80 via-dark-900/50 to-dark-900 z-10' />
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className='w-full h-full object-cover'
          >
            <source src='/video.mp4' type='video/mp4' />
          </video>
        </div>

        {/* Hero Content */}
        <div className='container-custom relative z-20 text-center'>
          <div className='max-w-5xl mx-auto'>
            <div className='overflow-hidden'>
              <h1 className='hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6'>
                We Create
              </h1>
            </div>
            <div className='overflow-hidden'>
              <h1 className='hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient mb-8'>
                Extraordinary
              </h1>
            </div>
            <div className='overflow-hidden'>
              <h1 className='hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8'>
                Animations
              </h1>
            </div>

            <p className='hero-subtitle text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12'>
              From concept to completion, we bring your vision to life with stunning animations and visual effects.
            </p>

            <div className='hero-cta flex flex-col sm:flex-row gap-6 justify-center'>
              <Link to='/portfolio' className='btn-primary'>
                View Our Work
              </Link>
              <Link to='/contact' className='btn-secondary'>
                Start a Project
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce'>
            <div className='w-6 h-10 border-2 border-white/30 rounded-full p-2'>
              <div className='w-1 h-3 bg-white rounded-full mx-auto animate-pulse' />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='stats-section section-padding bg-dark-800'>
        <div className='container-custom'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
            {stats.map((stat, index) => (
              <div key={index} className='stat-item text-center'>
                <h3 className='text-4xl lg:text-6xl font-bold text-gradient mb-2'>
                  {stat.number}
                </h3>
                <p className='text-gray-400 text-sm lg:text-base'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
              Our <span className='text-gradient'>Services</span>
            </h2>
            <p className='text-xl text-gray-400 max-w-3xl mx-auto'>
              We offer a comprehensive range of animation and visual effects services to bring your creative vision to life.
            </p>
          </div>

          <div className='services-grid grid grid-cols-1 md:grid-cols-2 gap-8'>
            {services.map((service, index) => (
              <div
                key={index}
                className='service-card group relative p-8 lg:p-10 glass-effect rounded-2xl hover-lift overflow-hidden'
              >
                <div className='absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                
                <div className='relative z-10'>
                  <div className='text-5xl mb-6'>{service.icon}</div>
                  <h3 className='text-2xl font-bold mb-4 group-hover:text-gradient transition-all duration-300'>
                    {service.title}
                  </h3>
                  <p className='text-gray-400 leading-relaxed'>
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className='showcase-section section-padding relative overflow-hidden'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
                Crafting Stories Through
                <span className='text-gradient block'>Animation</span>
              </h2>
              <p className='text-xl text-gray-400 mb-8 leading-relaxed'>
                We combine artistic excellence with technical innovation to create animations that captivate, inspire, and deliver results for our clients.
              </p>
              <Link to='/about' className='btn-primary inline-block'>
                Learn More About Us
              </Link>
            </div>

            <div className='showcase-image relative'>
              <div className='aspect-square rounded-2xl overflow-hidden glow-effect'>
                <img
                  src='https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800'
                  alt='Animation Studio'
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='absolute -bottom-6 -right-6 w-72 h-72 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full blur-3xl -z-10' />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding bg-gradient-primary relative overflow-hidden'>
        <div className='absolute inset-0 opacity-10'>
          <div className='absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-float' />
          <div className='absolute bottom-10 right-10 w-96 h-96 bg-accent-400 rounded-full blur-3xl animate-float' style={{ animationDelay: '2s' }} />
        </div>

        <div className='container-custom relative z-10 text-center'>
          <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
            Ready to Start Your Project?
          </h2>
          <p className='text-xl text-gray-100 max-w-2xl mx-auto mb-12'>
            Let's collaborate to create something extraordinary together.
          </p>
          <Link
            to='/contact'
            className='inline-block bg-white text-dark-900 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300'
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home