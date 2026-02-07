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
  Facebook
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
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

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      })
    }, 3000)
  }

  const contactInfo = [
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
      action: 'Schedule Meeting',
      href: '#'
    }
  ]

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

  return (
    <section id="contact" className="py-24 bg-[#1B263B] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1E88E5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#00BCD4]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#1E88E5] text-sm font-semibold uppercase tracking-widest mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            Let's Start a
            <span className="text-gradient"> Conversation</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            Ready to transform your business? Reach out to our team and let's discuss
            how we can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#0D1B2A] rounded-3xl p-8 border border-[#415A77]/20">
              <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>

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
                    Thank you for reaching out. We'll get back to you within 24 hours.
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
                        className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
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
                        className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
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
                        className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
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
                        className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                        placeholder="+965 XXXX XXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-[#E0E1DD] text-sm font-medium mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all"
                    >
                      <option value="">Select a service...</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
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
                      rows={4}
                      className="w-full bg-[#1B263B] border border-[#415A77]/30 rounded-xl px-4 py-3 text-white placeholder-[#778DA9] focus:border-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/20 transition-all resize-none"
                      placeholder="Tell us about your project and requirements..."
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

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="block bg-[#0D1B2A] rounded-2xl p-6 border border-[#415A77]/20 hover:border-[#1E88E5]/30 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <info.icon size={24} className="text-white" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-lg font-semibold text-white mb-2">{info.title}</h4>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-[#778DA9]">{detail}</p>
                    ))}
                  </div>
                  <span className="text-[#1E88E5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    {info.action} →
                  </span>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <div className="bg-[#0D1B2A] rounded-2xl p-6 border border-[#415A77]/20">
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
                    className="w-12 h-12 rounded-xl bg-[#1B263B] border border-[#415A77]/30 flex items-center justify-center text-[#778DA9] hover:text-[#1E88E5] hover:border-[#1E88E5]/30 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-[#0D1B2A] rounded-2xl overflow-hidden border border-[#415A77]/20">
              <div className="aspect-video bg-[#1B263B] flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin size={48} className="text-[#1E88E5] mx-auto mb-2" />
                  <p className="text-[#778DA9]">Kuwait City, Kuwait</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E88E5] text-sm font-medium mt-2 inline-block hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
