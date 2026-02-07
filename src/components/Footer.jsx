import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  ArrowUp
} from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    services: [
      { name: 'ERP Implementation', href: '/services' },
      { name: 'Custom Development', href: '/services' },
      { name: 'System Integration', href: '/services' },
      { name: 'Data Migration', href: '/services' },
      { name: 'Consulting', href: '/services' },
      { name: '24/7 Support', href: '/services' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Services', href: '/services' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Case Studies', href: '/services' },
      { name: 'Careers', href: '/about' },
      { name: 'Blog', href: '/' }
    ],
    resources: [
      { name: 'Odoo Apps', href: '/services' },
      { name: 'Documentation', href: '/services' },
      { name: 'Knowledge Base', href: '/about' },
      { name: 'FAQs', href: '/contact' },
      { name: 'System Status', href: '/contact' },
      { name: 'Partner Portal', href: '/contact' }
    ]
  }

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ]

  return (
    <footer className="bg-[#0D1B2A] pt-20 pb-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1E88E5]/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#00BCD4]/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-[#415A77]/20">
          {/* Company Info */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-2xl tracking-tight">SOOR</span>
                <span className="text-[#778DA9] text-xs tracking-widest uppercase">Technologies</span>
              </div>
            </Link>

            <p className="text-[#778DA9] mb-6 max-w-sm leading-relaxed">
              Kuwait's leading Odoo partner, transforming businesses with enterprise-grade
              ERP solutions, custom development, and digital innovation.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="https://maps.google.com"
                className="flex items-center gap-3 text-[#778DA9] hover:text-[#1E88E5] transition-colors"
              >
                <MapPin size={18} />
                <span className="text-sm">Fahad Alsalem St, Kuwait City</span>
              </a>
              <a
                href="tel:+96522008825"
                className="flex items-center gap-3 text-[#778DA9] hover:text-[#1E88E5] transition-colors"
              >
                <Phone size={18} />
                <span className="text-sm">+965 2200 8825</span>
              </a>
              <a
                href="mailto:info@soortechnologies.com"
                className="flex items-center gap-3 text-[#778DA9] hover:text-[#1E88E5] transition-colors"
              >
                <Mail size={18} />
                <span className="text-sm">info@soortechnologies.com</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-[#1B263B] border border-[#415A77]/30 flex items-center justify-center text-[#778DA9] hover:text-[#1E88E5] hover:border-[#1E88E5]/30 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#778DA9] hover:text-[#1E88E5] text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#778DA9] hover:text-[#1E88E5] text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#778DA9] hover:text-[#1E88E5] text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[#778DA9] text-sm">
            <span>&copy; {new Date().getFullYear()} SOOR Technologies. All rights reserved.</span>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-[#1E88E5] transition-colors">Privacy Policy</a>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-[#1E88E5] transition-colors">Terms of Service</a>
          </div>

          {/* Odoo Partner Badge */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#714B67]/20 border border-[#714B67]/30 rounded-full px-4 py-2">
              <div className="w-6 h-6 bg-[#714B67] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">O</span>
              </div>
              <span className="text-[#778DA9] text-xs font-medium">Official Odoo Partner</span>
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-lg bg-[#1E88E5] flex items-center justify-center text-white hover:bg-[#1976D2] transition-all"
              aria-label="Back to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
