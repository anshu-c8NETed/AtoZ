import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Services', path: '/services' },
      { name: 'Portfolio', path: '/portfolio' },
      { name: 'Contact', path: '/contact' },
    ],
    services: [
      { name: '2D Animation' },
      { name: '3D Animation' },
      { name: 'Motion Graphics' },
      { name: 'Visual Effects' },
    ],
    social: [
      { name: 'Instagram', url: '#' },
      { name: 'Twitter', url: '#' },
      { name: 'LinkedIn', url: '#' },
      { name: 'Behance', url: '#' },
    ],
  }

  return (
    <footer className='bg-dark-900 border-t border-dark-700'>
      <div className='container-custom py-12 lg:py-16'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12'>
          {/* Brand */}
          <div className='space-y-4'>
            <h3 className='text-3xl font-display font-bold text-gradient'>
              AtoZ
            </h3>
            <p className='text-gray-400 text-sm leading-relaxed'>
              Creating stunning animations and visual experiences that bring your stories to life.
            </p>
            <div className='flex space-x-4'>
              {footerLinks.social.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className='w-10 h-10 flex items-center justify-center rounded-full glass-effect hover:bg-primary-500 transition-all duration-300'
                  aria-label={link.name}
                >
                  <span className='text-xs'>{link.name[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>Company</h4>
            <ul className='space-y-2'>
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className='text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>Services</h4>
            <ul className='space-y-2'>
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <span className='text-gray-400 text-sm'>
                    {link.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>Get in Touch</h4>
            <ul className='space-y-3 text-sm text-gray-400'>
              <li>
                <a href='mailto:contact@atoz-studio.com' className='hover:text-primary-400 transition-colors'>
                  contact@atoz-studio.com
                </a>
              </li>
              <li>
                <a href='tel:+15551234567' className='hover:text-primary-400 transition-colors'>
                  +1 (555) 123-4567
                </a>
              </li>
              <li className='pt-2'>
                <p>123 Animation Street</p>
                <p>Creative District, NY 10001</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='mt-12 pt-8 border-t border-dark-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
          <p className='text-gray-400 text-sm'>
            © {currentYear} AtoZ Animation Studio. All rights reserved.
          </p>
          <div className='flex space-x-6 text-sm'>
            <Link to='/privacy' className='text-gray-400 hover:text-primary-400 transition-colors'>
              Privacy Policy
            </Link>
            <Link to='/terms' className='text-gray-400 hover:text-primary-400 transition-colors'>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer