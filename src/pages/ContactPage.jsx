import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Linkedin,
  Twitter,
  Facebook,
  MessageSquare,
  Sparkles
} from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      })
    }, 3000)
  }

  const services = [
    'ERP Implementation',
    'Custom Development',
    'System Integration',
    'Data Migration',
    'Consulting',
    'Training',
    'Support',
    'Other'
  ]

  const budgetRanges = [
    'Under $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    'Over $100,000',
    'Not Sure'
  ]

  return (
    <div className="bg-[#0D1B2A] min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1E88E5]/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 bg-[#1B263B] border border-[#415A77]/30 rounded-full px-4 py-2 mb-6">
              <MessageSquare size={16} className="text-[#00BCD4]" />
              <span className="text-[#E0E1DD] text-sm font-medium">Let's Talk Business</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 section-title">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-[#778DA9]">
              Ready to transform your business? Let's discuss how we can help you
              achieve your goals with our enterprise solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="bg-[#1B263B] rounded-3xl p-8 md:p-10 border border-[#415A77]/20">
                <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                <p className="text-[#778DA9] mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#4CAF50]/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} className="text-[#4CAF50]" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                    <p className="text-[#778DA9]">
                      Thank you for reaching out. We'll get back to you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="company" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                          placeholder="+965 XXXX XXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                        >
                          <option value="">Select a service...</option>
                          {services.map((service) => (
                            <option key={service} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                        >
                          <option value="">Select budget range...</option>
                          {budgetRanges.map((range) => (
                            <option key={range} value={range}>{range}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-[#0D1B2A] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all resize-none"
                        placeholder="Tell us about your project, goals, and requirements..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={20} />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Contact Cards */}
              {[
                {
                  icon: MapPin,
                  title: 'Visit Our Office',
                  details: ['Fahad Alsalem St, Momentum Group', 'Kuwait City, Kuwait'],
                  action: 'Get Directions',
                  href: 'https://maps.google.com'
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  details: ['+965 2200 8825', 'Sun-Thu: 9AM - 6PM'],
                  action: 'Call Now',
                  href: 'tel:+96522008825'
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  details: ['info@soortechnologies.com', 'We reply within 24 hours'],
                  action: 'Send Email',
                  href: 'mailto:info@soortechnologies.com'
                },
                {
                  icon: Clock,
                  title: 'Business Hours',
                  details: ['Sunday - Thursday', '9:00 AM - 6:00 PM'],
                  action: null,
                  href: null
                }
              ].map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1B263B] rounded-2xl p-6 border border-[#415A77]/20 hover:border-[#1E88E5]/30 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] flex items-center justify-center flex-shrink-0">
                      <info.icon size={20} className="text-white" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-lg font-semibold text-white mb-2">{info.title}</h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-[#778DA9] text-sm">{detail}</p>
                      ))}
                      {info.action && (
                        <a
                          href={info.href}
                          className="text-[#1E88E5] text-sm font-medium mt-2 inline-block hover:text-[#00BCD4] transition-colors"
                        >
                          {info.action} →
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Links */}
              <div className="bg-[#1B263B] rounded-2xl p-6 border border-[#415A77]/20">
                <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  {[
                    { icon: Linkedin, href: '#', label: 'LinkedIn' },
                    { icon: Twitter, href: '#', label: 'Twitter' },
                    { icon: Facebook, href: '#', label: 'Facebook' }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl bg-[#0D1B2A] border border-[#415A77]/30 flex items-center justify-center text-[#778DA9] hover:text-[#1E88E5] hover:border-[#1E88E5]/30 transition-all"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Response Badge */}
              <div className="bg-gradient-to-br from-[#0F4C81] to-[#1E88E5] rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Sparkles size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Quick Response</h4>
                    <p className="text-white/80 text-sm">
                      We typically respond within 2-4 hours during business days
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1B263B] rounded-3xl overflow-hidden border border-[#415A77]/20">
            <div className="aspect-[21/9] bg-[#0D1B2A] flex items-center justify-center relative">
              <div className="text-center">
                <MapPin size={64} className="text-[#1E88E5] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Kuwait City, Kuwait</h3>
                <p className="text-[#778DA9] mb-4">Fahad Alsalem St, Momentum Group</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1E88E5] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1976D2] transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
