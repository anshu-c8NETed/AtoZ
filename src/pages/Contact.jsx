import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We\'ll get back to you soon.')
  }

  useGSAP(() => {
    // Hero animation
    gsap.from('.contact-hero', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    })

    // Form animation
    gsap.from('.form-field', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.5,
    })

    // Contact info animation
    gsap.from('.contact-info-card', {
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.3,
    })
  }, [])

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      content: 'contact@atoz-studio.com',
      link: 'mailto:contact@atoz-studio.com',
    },
    {
      icon: '📞',
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: '📍',
      title: 'Location',
      content: '123 Animation Street, Creative District, NY 10001',
      link: null,
    },
  ]

  return (
    <div className='pt-32'>
      {/* Hero Section */}
      <section className='section-padding bg-gradient-dark'>
        <div className='container-custom text-center'>
          <div className='overflow-hidden'>
            <h1 className='contact-hero text-5xl lg:text-7xl font-display font-bold mb-6'>
              Get In <span className='text-gradient'>Touch</span>
            </h1>
          </div>
          <div className='overflow-hidden'>
            <p className='contact-hero text-xl text-gray-400 max-w-3xl mx-auto'>
              Ready to start your project? Let's discuss how we can bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12'>
            {/* Contact Form */}
            <div className='order-2 lg:order-1'>
              <div className='glass-effect rounded-3xl p-8 lg:p-12'>
                <h2 className='text-3xl font-bold mb-8'>Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className='space-y-6'>
                  <div className='form-field'>
                    <label htmlFor='name' className='block text-sm font-semibold mb-2'>
                      Name *
                    </label>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors'
                      placeholder='John Doe'
                    />
                  </div>

                  <div className='form-field'>
                    <label htmlFor='email' className='block text-sm font-semibold mb-2'>
                      Email *
                    </label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors'
                      placeholder='john@example.com'
                    />
                  </div>

                  <div className='form-field'>
                    <label htmlFor='company' className='block text-sm font-semibold mb-2'>
                      Company
                    </label>
                    <input
                      type='text'
                      id='company'
                      name='company'
                      value={formData.company}
                      onChange={handleChange}
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors'
                      placeholder='Your Company'
                    />
                  </div>

                  <div className='form-field'>
                    <label htmlFor='service' className='block text-sm font-semibold mb-2'>
                      Service Interested In *
                    </label>
                    <select
                      id='service'
                      name='service'
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors'
                    >
                      <option value=''>Select a service</option>
                      <option value='2d'>2D Animation</option>
                      <option value='3d'>3D Animation</option>
                      <option value='motion'>Motion Graphics</option>
                      <option value='vfx'>Visual Effects</option>
                      <option value='other'>Other</option>
                    </select>
                  </div>

                  <div className='form-field'>
                    <label htmlFor='budget' className='block text-sm font-semibold mb-2'>
                      Budget Range
                    </label>
                    <select
                      id='budget'
                      name='budget'
                      value={formData.budget}
                      onChange={handleChange}
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors'
                    >
                      <option value=''>Select budget range</option>
                      <option value='5-10k'>$5,000 - $10,000</option>
                      <option value='10-25k'>$10,000 - $25,000</option>
                      <option value='25-50k'>$25,000 - $50,000</option>
                      <option value='50k+'>$50,000+</option>
                    </select>
                  </div>

                  <div className='form-field'>
                    <label htmlFor='message' className='block text-sm font-semibold mb-2'>
                      Message *
                    </label>
                    <textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows='5'
                      className='w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors resize-none'
                      placeholder='Tell us about your project...'
                    />
                  </div>

                  <button
                    type='submit'
                    className='w-full btn-primary'
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className='order-1 lg:order-2 space-y-6'>
              <div>
                <h2 className='text-3xl font-bold mb-4'>Contact Information</h2>
                <p className='text-gray-400 leading-relaxed mb-8'>
                  Have a question or want to discuss a project? We'd love to hear from you. Reach out through any of the following channels.
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className='contact-info-card glass-effect rounded-2xl p-6 hover-lift'
                >
                  <div className='flex items-start space-x-4'>
                    <div className='text-4xl'>{info.icon}</div>
                    <div className='flex-1'>
                      <h3 className='text-lg font-semibold mb-2'>{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className='text-gray-400 hover:text-primary-400 transition-colors'
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className='text-gray-400'>{info.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className='contact-info-card glass-effect rounded-2xl p-6'>
                <h3 className='text-lg font-semibold mb-4'>Follow Us</h3>
                <div className='flex space-x-4'>
                  {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map((social, index) => (
                    <a
                      key={index}
                      href='#'
                      className='w-12 h-12 flex items-center justify-center rounded-full glass-effect hover:bg-primary-500 transition-all duration-300'
                      aria-label={social}
                    >
                      <span className='text-sm font-bold'>{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div className='contact-info-card glass-effect rounded-2xl p-6'>
                <h3 className='text-lg font-semibold mb-4'>Business Hours</h3>
                <div className='space-y-2 text-sm text-gray-400'>
                  <div className='flex justify-between'>
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className='py-12 bg-dark-800'>
        <div className='container-custom'>
          <div className='aspect-video rounded-3xl overflow-hidden glass-effect'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890'
              width='100%'
              height='100%'
              style={{ border: 0 }}
              allowFullScreen=''
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              title='Location Map'
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact