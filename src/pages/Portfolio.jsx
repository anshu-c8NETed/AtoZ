import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Portfolio = () => {
  const [filter, setFilter] = useState('all')
  const gridRef = useRef(null)

  const categories = ['all', '2d', '3d', 'motion', 'vfx']

  const projects = [
    {
      id: 1,
      title: 'Brand Motion Graphics',
      category: 'motion',
      image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800',
      client: 'Tech Corp',
    },
    {
      id: 2,
      title: 'Character Animation',
      category: '2d',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      client: 'Animation Studio',
    },
    {
      id: 3,
      title: 'Product Visualization',
      category: '3d',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
      client: 'Design Co',
    },
    {
      id: 4,
      title: 'VFX Compositing',
      category: 'vfx',
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800',
      client: 'Film Production',
    },
    {
      id: 5,
      title: 'Explainer Animation',
      category: '2d',
      image: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800',
      client: 'Startup Inc',
    },
    {
      id: 6,
      title: 'Architectural Walkthrough',
      category: '3d',
      image: 'https://images.unsplash.com/photo-1618005198946-e06c8674fbcb?w=800',
      client: 'Architecture Firm',
    },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  useGSAP(() => {
    // Hero animation
    gsap.from('.portfolio-hero', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Filter buttons animation
    gsap.from('.filter-btn', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.5,
    })
  }, [])

  useGSAP(() => {
    // Re-animate grid on filter change
    gsap.from('.project-card', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    })
  }, [filter])

  return (
    <div className='pt-32'>
      {/* Hero Section */}
      <section className='section-padding bg-gradient-dark'>
        <div className='container-custom text-center'>
          <div className='overflow-hidden'>
            <h1 className='portfolio-hero text-5xl lg:text-7xl font-display font-bold mb-6'>
              Our <span className='text-gradient'>Portfolio</span>
            </h1>
          </div>
          <div className='overflow-hidden'>
            <p className='portfolio-hero text-xl text-gray-400 max-w-3xl mx-auto'>
              Explore our collection of award-winning animations and visual effects projects.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className='py-12 bg-dark-800/50'>
        <div className='container-custom'>
          <div className='flex flex-wrap justify-center gap-4'>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`filter-btn px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
                  filter === category
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white scale-105'
                    : 'glass-effect text-gray-400 hover:text-white hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div ref={gridRef} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className='project-card group relative overflow-hidden rounded-2xl hover-lift'
              >
                <div className='aspect-[4/3] overflow-hidden'>
                  <img
                    src={project.image}
                    alt={project.title}
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                  />
                </div>

                {/* Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6'>
                  <h3 className='text-2xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300'>
                    {project.title}
                  </h3>
                  <p className='text-gray-400 mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75'>
                    {project.client}
                  </p>
                  <button className='btn-primary text-sm px-6 py-2 inline-block self-start transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100'>
                    View Project
                  </button>
                </div>

                {/* Category Badge */}
                <div className='absolute top-4 right-4 px-4 py-2 glass-effect rounded-full text-xs font-semibold uppercase'>
                  {project.category}
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className='text-center mt-16'>
            <button className='btn-secondary'>
              Load More Projects
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding bg-dark-800'>
        <div className='container-custom text-center'>
          <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
            Like What You See?
          </h2>
          <p className='text-xl text-gray-400 max-w-2xl mx-auto mb-12'>
            Let's create something amazing together. Contact us to discuss your next project.
          </p>
          <a href='/contact' className='btn-primary'>
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  )
}

export default Portfolio