import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Services = () => {
  const services = [
    {
      title: '2D Animation',
      description: 'From traditional hand-drawn to digital 2D animation, we create fluid, expressive animations that bring your characters and stories to life with artistic excellence.',
      features: [
        'Character Animation',
        'Explainer Videos',
        'Storyboarding',
        'Frame-by-Frame Animation',
      ],
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: '3D Animation',
      description: 'Cutting-edge 3D animation services that create immersive experiences. From product visualization to architectural walkthroughs, we bring depth and realism to your vision.',
      features: [
        'Character Modeling',
        'Product Visualization',
        'Architectural Rendering',
        'Environment Design',
      ],
      icon: '🎬',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic motion design that captivates audiences. We create stunning visual narratives through kinetic typography, logo animations, and abstract compositions.',
      features: [
        'Logo Animation',
        'Kinetic Typography',
        'Infographics',
        'UI/UX Animation',
      ],
      icon: '⚡',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Visual Effects',
      description: 'Professional VFX that seamlessly blend reality and imagination. From compositing to particle effects, we enhance your footage with cinematic quality.',
      features: [
        'Compositing',
        'Color Grading',
        'Particle Effects',
        'Rotoscoping',
      ],
      icon: '✨',
      color: 'from-green-500 to-teal-500',
    },
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We start by understanding your vision, goals, and target audience.',
    },
    {
      step: '02',
      title: 'Concept',
      description: 'Our team develops creative concepts and storyboards for your approval.',
    },
    {
      step: '03',
      title: 'Production',
      description: 'We bring your project to life with expert animation and attention to detail.',
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Final polishing, rendering, and delivery in your preferred format.',
    },
  ]

  useGSAP(() => {
    // Hero animation
    gsap.from('.services-hero', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Services cards animation
    gsap.from('.service-detail-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Process timeline animation
    gsap.from('.process-item', {
      scrollTrigger: {
        trigger: '.process-section',
        start: 'top 80%',
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    })
  }, [])

  return (
    <div className='pt-32'>
      {/* Hero Section */}
      <section className='section-padding bg-gradient-dark'>
        <div className='container-custom text-center'>
          <div className='overflow-hidden'>
            <h1 className='services-hero text-5xl lg:text-7xl font-display font-bold mb-6'>
              Our <span className='text-gradient'>Services</span>
            </h1>
          </div>
          <div className='overflow-hidden'>
            <p className='services-hero text-xl text-gray-400 max-w-3xl mx-auto'>
              From concept to completion, we offer comprehensive animation and visual effects services.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className='section-padding services-grid'>
        <div className='container-custom'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {services.map((service, index) => (
              <div
                key={index}
                className='service-detail-card group relative p-8 lg:p-12 glass-effect rounded-3xl hover-lift overflow-hidden'
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                <div className='relative z-10'>
                  {/* Icon */}
                  <div className='text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300'>
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className='text-3xl font-bold mb-4 group-hover:text-gradient transition-all duration-300'>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className='text-gray-400 mb-6 leading-relaxed'>
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className='space-y-3'>
                    {service.features.map((feature, idx) => (
                      <li key={idx} className='flex items-center text-gray-300'>
                        <span className='w-2 h-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mr-3' />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className='mt-8 px-6 py-3 glass-effect rounded-full text-sm font-semibold hover:bg-primary-500 transition-all duration-300'>
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className='process-section section-padding bg-dark-800'>
        <div className='container-custom'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
              Our <span className='text-gradient'>Process</span>
            </h2>
            <p className='text-xl text-gray-400 max-w-3xl mx-auto'>
              A streamlined workflow that ensures quality and efficiency at every stage.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {process.map((item, index) => (
              <div key={index} className='process-item relative'>
                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className='hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-500/50 to-transparent' />
                )}

                <div className='relative p-8 glass-effect rounded-2xl hover-lift'>
                  {/* Step Number */}
                  <div className='text-6xl font-bold text-gradient mb-4 opacity-50'>
                    {item.step}
                  </div>

                  {/* Title */}
                  <h3 className='text-2xl font-bold mb-3'>{item.title}</h3>

                  {/* Description */}
                  <p className='text-gray-400 leading-relaxed'>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div className='glass-effect rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-br from-primary-600/20 to-accent-600/20' />
            
            <div className='relative z-10'>
              <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
                Ready to Get Started?
              </h2>
              <p className='text-xl text-gray-400 max-w-2xl mx-auto mb-12'>
                Transform your ideas into stunning animations. Let's discuss your project today.
              </p>
              <div className='flex flex-col sm:flex-row gap-6 justify-center'>
                <a href='/contact' className='btn-primary'>
                  Start Your Project
                </a>
                <a href='/portfolio' className='btn-secondary'>
                  View Our Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services