import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const team = [
    {
      name: 'Alex Johnson',
      role: 'Creative Director',
      image: 'https://i.pravatar.cc/400?img=33',
    },
    {
      name: 'Sarah Chen',
      role: 'Lead Animator',
      image: 'https://i.pravatar.cc/400?img=45',
    },
    {
      name: 'Mike Rodriguez',
      role: '3D Artist',
      image: 'https://i.pravatar.cc/400?img=12',
    },
    {
      name: 'Emily Watson',
      role: 'VFX Supervisor',
      image: 'https://i.pravatar.cc/400?img=47',
    },
  ]

  const values = [
    {
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge technology and creative solutions.',
      icon: '💡',
    },
    {
      title: 'Excellence',
      description: 'Delivering exceptional quality in every frame of every project.',
      icon: '⭐',
    },
    {
      title: 'Collaboration',
      description: 'Working closely with clients to bring their vision to life.',
      icon: '🤝',
    },
    {
      title: 'Passion',
      description: 'Driven by our love for animation and storytelling.',
      icon: '❤️',
    },
  ]

  useGSAP(() => {
    // Hero animation
    gsap.from('.about-hero', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Story section animation
    gsap.from('.story-content', {
      scrollTrigger: {
        trigger: '.story-section',
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })

    // Values animation
    gsap.from('.value-card', {
      scrollTrigger: {
        trigger: '.values-grid',
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    })

    // Team animation
    gsap.from('.team-member', {
      scrollTrigger: {
        trigger: '.team-grid',
        start: 'top 80%',
      },
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)',
    })
  }, [])

  return (
    <div className='pt-32'>
      {/* Hero Section */}
      <section className='section-padding bg-gradient-dark'>
        <div className='container-custom text-center'>
          <div className='overflow-hidden'>
            <h1 className='about-hero text-5xl lg:text-7xl font-display font-bold mb-6'>
              About <span className='text-gradient'>AtoZ</span>
            </h1>
          </div>
          <div className='overflow-hidden'>
            <p className='about-hero text-xl text-gray-400 max-w-3xl mx-auto'>
              We're a team of passionate animators and visual artists creating extraordinary experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className='story-section section-padding'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div className='story-content'>
              <h2 className='text-4xl lg:text-5xl font-display font-bold mb-6'>
                Our <span className='text-gradient'>Story</span>
              </h2>
              <div className='space-y-4 text-gray-400 leading-relaxed'>
                <p>
                  Founded in 2009, AtoZ Animation Studio began with a simple mission: to create animations that inspire, engage, and leave lasting impressions. What started as a small team of passionate artists has grown into a full-service animation studio serving clients worldwide.
                </p>
                <p>
                  Over the years, we've had the privilege of working with some of the world's most innovative brands, creating everything from explainer videos to feature-length animations. Our commitment to excellence and innovation has earned us numerous industry awards and, more importantly, the trust of our clients.
                </p>
                <p>
                  Today, we continue to push the boundaries of what's possible in animation and visual effects, combining artistic vision with cutting-edge technology to bring stories to life.
                </p>
              </div>
            </div>

            <div className='story-content relative'>
              <div className='aspect-square rounded-2xl overflow-hidden glow-effect'>
                <img
                  src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=800'
                  alt='Our Team'
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='absolute -bottom-6 -right-6 w-72 h-72 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full blur-3xl -z-10' />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className='section-padding bg-dark-800'>
        <div className='container-custom'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
              Our <span className='text-gradient'>Values</span>
            </h2>
            <p className='text-xl text-gray-400 max-w-3xl mx-auto'>
              The principles that guide everything we do.
            </p>
          </div>

          <div className='values-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {values.map((value, index) => (
              <div key={index} className='value-card group text-center p-8 glass-effect rounded-2xl hover-lift'>
                <div className='text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300'>
                  {value.icon}
                </div>
                <h3 className='text-2xl font-bold mb-3 group-hover:text-gradient transition-all duration-300'>
                  {value.title}
                </h3>
                <p className='text-gray-400 leading-relaxed'>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-display font-bold mb-6'>
              Meet Our <span className='text-gradient'>Team</span>
            </h2>
            <p className='text-xl text-gray-400 max-w-3xl mx-auto'>
              Talented individuals united by a passion for animation.
            </p>
          </div>

          <div className='team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {team.map((member, index) => (
              <div key={index} className='team-member group'>
                <div className='relative overflow-hidden rounded-2xl mb-4'>
                  <img
                    src={member.image}
                    alt={member.name}
                    className='w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                </div>
                <h3 className='text-xl font-bold mb-1'>{member.name}</h3>
                <p className='text-gray-400 text-sm'>{member.role}</p>
              </div>
            ))}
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
            Join Our Journey
          </h2>
          <p className='text-xl text-gray-100 max-w-2xl mx-auto mb-12'>
            We're always looking for talented individuals to join our team.
          </p>
          <a
            href='/contact'
            className='inline-block bg-white text-dark-900 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300'
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  )
}

export default About