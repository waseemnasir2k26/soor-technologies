import { motion } from 'framer-motion'
import {
  MessageSquare,
  Target,
  Shield,
  Heart,
  Clock,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react'

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: MessageSquare,
      title: 'Transparent Communication',
      description: 'Clear, consistent updates throughout every project phase. No surprises, just steady progress toward your goals.',
      highlight: 'Weekly progress reports'
    },
    {
      icon: Target,
      title: 'Client-First Priority',
      description: 'Your success is our success. We align every decision with your business objectives and long-term vision.',
      highlight: 'Dedicated account manager'
    },
    {
      icon: Shield,
      title: 'Unwavering Responsibility',
      description: 'We own every aspect of your project, taking full accountability for deliverables, timelines, and outcomes.',
      highlight: '100% delivery guarantee'
    },
    {
      icon: Heart,
      title: 'Honest Partnership',
      description: 'We provide candid advice, realistic expectations, and genuine recommendations—even when it\'s not the easy answer.',
      highlight: 'No hidden costs'
    },
    {
      icon: Clock,
      title: 'Rapid Response',
      description: 'Time-sensitive issues demand immediate attention. Our support team is available around the clock.',
      highlight: '24/7 emergency support'
    },
    {
      icon: Zap,
      title: 'Future-Proof Solutions',
      description: 'We build with scalability in mind, ensuring your systems grow seamlessly with your business.',
      highlight: 'Scalable architecture'
    }
  ]

  const certifications = [
    'Odoo Official Partner',
    'ISO 27001 Compliant',
    'GDPR Ready',
    'Certified Developers'
  ]

  return (
    <section id="why-us" className="py-24 bg-gradient-to-b from-[#1B263B] to-[#0D1B2A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1E88E5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#00BCD4]/5 rounded-full blur-3xl" />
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
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            The SOOR
            <span className="text-gradient"> Difference</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            We don't just deliver projects—we build lasting partnerships based on
            trust, transparency, and tangible results.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#0D1B2A] rounded-2xl p-8 border border-[#415A77]/20 hover:border-[#1E88E5]/30 transition-all duration-300 card-hover"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <reason.icon size={28} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#1E88E5] transition-colors">
                {reason.title}
              </h3>
              <p className="text-[#778DA9] mb-4 leading-relaxed">
                {reason.description}
              </p>

              {/* Highlight */}
              <div className="flex items-center gap-2 text-[#00BCD4]">
                <CheckCircle2 size={16} />
                <span className="text-sm font-medium">{reason.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0D1B2A] rounded-2xl p-8 border border-[#415A77]/20"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Certified & Trusted
              </h3>
              <p className="text-[#778DA9]">
                Industry-recognized certifications that guarantee quality and security.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-2 bg-[#1B263B] px-4 py-2 rounded-full border border-[#415A77]/30"
                >
                  <CheckCircle2 size={16} className="text-[#4CAF50]" />
                  <span className="text-white text-sm font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-[#778DA9] mb-6 text-lg">
            Experience the difference of working with a truly dedicated technology partner.
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Let's Talk
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs
