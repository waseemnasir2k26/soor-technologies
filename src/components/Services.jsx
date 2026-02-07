import { motion } from 'framer-motion'
import {
  Code,
  Settings,
  Link,
  Database,
  MessageSquare,
  HeadphonesIcon,
  GraduationCap,
  Wrench,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored software solutions built from the ground up to match your unique business requirements and workflows.',
      features: ['Bespoke modules', 'API development', 'Mobile apps'],
      color: '#1E88E5',
      gradient: 'from-[#1E88E5] to-[#1976D2]'
    },
    {
      icon: Settings,
      title: 'ERP Implementation',
      description: 'End-to-end Odoo ERP deployment with seamless configuration, ensuring your business runs at peak efficiency.',
      features: ['Full deployment', 'Configuration', 'Go-live support'],
      color: '#00BCD4',
      gradient: 'from-[#00BCD4] to-[#0097A7]'
    },
    {
      icon: Link,
      title: 'System Integration',
      description: 'Connect your existing tools and platforms with Odoo for a unified, streamlined operational ecosystem.',
      features: ['API integration', 'Data sync', 'Third-party apps'],
      color: '#0F4C81',
      gradient: 'from-[#0F4C81] to-[#0A3A63]'
    },
    {
      icon: Database,
      title: 'Data Migration',
      description: 'Secure and accurate data transfer from legacy systems to Odoo, preserving your business intelligence.',
      features: ['Data mapping', 'Validation', 'Zero downtime'],
      color: '#7C4DFF',
      gradient: 'from-[#7C4DFF] to-[#651FFF]'
    },
    {
      icon: MessageSquare,
      title: 'Strategic Consulting',
      description: 'Expert guidance to maximize your Odoo investment and align technology with business objectives.',
      features: ['Needs analysis', 'Roadmap planning', 'ROI optimization'],
      color: '#FF6B6B',
      gradient: 'from-[#FF6B6B] to-[#EE5A5A]'
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Round-the-clock technical assistance ensuring your systems run smoothly without interruption.',
      features: ['Ticket system', 'Phone support', 'Emergency response'],
      color: '#4CAF50',
      gradient: 'from-[#4CAF50] to-[#43A047]'
    },
    {
      icon: GraduationCap,
      title: 'Training & Workshops',
      description: 'Comprehensive training programs to empower your team with the skills to leverage Odoo effectively.',
      features: ['On-site training', 'Documentation', 'Certification'],
      color: '#FF9800',
      gradient: 'from-[#FF9800] to-[#F57C00]'
    },
    {
      icon: Wrench,
      title: 'Customization',
      description: 'Fine-tune every aspect of your Odoo instance with custom modules, reports, and workflow automation.',
      features: ['Module tweaks', 'Custom reports', 'Workflow automation'],
      color: '#E91E63',
      gradient: 'from-[#E91E63] to-[#C2185B]'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  return (
    <section id="services" className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E88E5]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#00BCD4]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#1E88E5] text-sm font-semibold uppercase tracking-widest mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            Comprehensive Enterprise
            <br />
            <span className="text-gradient">Technology Solutions</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            From implementation to ongoing support, we provide end-to-end services
            that drive business growth and operational excellence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative bg-[#1B263B] rounded-2xl p-6 border border-[#415A77]/20 hover:border-[#1E88E5]/50 transition-all duration-300 card-hover overflow-hidden"
            >
              {/* Hover Gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${service.color} 0%, transparent 100%)`
                }}
              />

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon size={24} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#1E88E5] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#778DA9] text-sm mb-5 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#E0E1DD]">
                    <CheckCircle2 size={14} style={{ color: service.color }} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E88E5] group-hover:text-[#00BCD4] transition-colors"
              >
                Learn more
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-[#778DA9] mb-6">
            Need a custom solution? Let's discuss your unique requirements.
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Schedule a Free Consultation
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
