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
  CheckCircle2,
  Sparkles,
  Zap,
  Shield,
  Users
} from 'lucide-react'

const ServicesPage = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Development',
      description: 'We build bespoke software solutions tailored to your unique business requirements. From custom Odoo modules to standalone applications, our development team delivers scalable, maintainable code that grows with your business.',
      features: [
        'Custom Odoo module development',
        'API development and integration',
        'Mobile application development',
        'Web application development',
        'Legacy system modernization',
        'Performance optimization'
      ],
      benefits: 'Reduce manual work by up to 60% with automated workflows',
      color: '#1E88E5',
      gradient: 'from-[#1E88E5] to-[#1976D2]'
    },
    {
      icon: Settings,
      title: 'ERP Implementation',
      description: 'End-to-end Odoo ERP deployment with seamless configuration. We handle everything from initial planning to go-live support, ensuring your business runs at peak efficiency from day one.',
      features: [
        'Full Odoo deployment',
        'Business process analysis',
        'System configuration',
        'User acceptance testing',
        'Go-live support',
        'Post-implementation review'
      ],
      benefits: 'Average 30% increase in operational efficiency',
      color: '#00BCD4',
      gradient: 'from-[#00BCD4] to-[#0097A7]'
    },
    {
      icon: Link,
      title: 'System Integration',
      description: 'Connect your existing tools and platforms with Odoo for a unified operational ecosystem. We eliminate data silos and create seamless workflows across all your business systems.',
      features: [
        'Third-party API integration',
        'Real-time data synchronization',
        'Payment gateway integration',
        'E-commerce platform integration',
        'CRM and marketing tools',
        'Business intelligence tools'
      ],
      benefits: 'Eliminate data silos and reduce errors by 90%',
      color: '#0F4C81',
      gradient: 'from-[#0F4C81] to-[#0A3A63]'
    },
    {
      icon: Database,
      title: 'Data Migration',
      description: 'Secure and accurate data transfer from legacy systems to Odoo. We preserve your business intelligence while ensuring a smooth transition with zero downtime.',
      features: [
        'Data mapping and cleansing',
        'Historical data preservation',
        'Validation and verification',
        'Parallel running support',
        'Rollback procedures',
        'Post-migration auditing'
      ],
      benefits: '100% data integrity with zero business disruption',
      color: '#7C4DFF',
      gradient: 'from-[#7C4DFF] to-[#651FFF]'
    },
    {
      icon: MessageSquare,
      title: 'Strategic Consulting',
      description: 'Expert guidance to maximize your Odoo investment. We analyze your business processes and recommend solutions that align technology with your strategic objectives.',
      features: [
        'Business needs analysis',
        'Digital transformation roadmap',
        'ROI optimization strategies',
        'Best practice recommendations',
        'Vendor selection assistance',
        'Change management planning'
      ],
      benefits: 'Make informed decisions backed by industry expertise',
      color: '#FF6B6B',
      gradient: 'from-[#FF6B6B] to-[#EE5A5A]'
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Round-the-clock technical assistance ensuring your systems run smoothly. Our dedicated support team is always ready to help, no matter the time or complexity of the issue.',
      features: [
        'Dedicated support portal',
        'Phone and email support',
        'Emergency response team',
        'Proactive monitoring',
        'Regular health checks',
        'Performance optimization'
      ],
      benefits: 'Average response time under 30 minutes',
      color: '#4CAF50',
      gradient: 'from-[#4CAF50] to-[#43A047]'
    },
    {
      icon: GraduationCap,
      title: 'Training & Workshops',
      description: 'Comprehensive training programs to empower your team. We ensure your staff has the skills and confidence to leverage Odoo effectively from day one.',
      features: [
        'On-site and remote training',
        'Role-based curriculum',
        'Hands-on workshops',
        'Training documentation',
        'Video tutorials',
        'Certification programs'
      ],
      benefits: 'Reduce support tickets by 70% with trained users',
      color: '#FF9800',
      gradient: 'from-[#FF9800] to-[#F57C00]'
    },
    {
      icon: Wrench,
      title: 'Customization',
      description: 'Fine-tune every aspect of your Odoo instance. We customize modules, create custom reports, and automate workflows to match your exact business processes.',
      features: [
        'Module customization',
        'Custom report development',
        'Workflow automation',
        'UI/UX enhancements',
        'Access rights configuration',
        'Dashboard customization'
      ],
      benefits: 'Perfectly aligned system for maximum productivity',
      color: '#E91E63',
      gradient: 'from-[#E91E63] to-[#C2185B]'
    },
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
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00BCD4]/10 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 bg-[#1B263B] border border-[#415A77]/30 rounded-full px-4 py-2 mb-6">
              <Sparkles size={16} className="text-[#00BCD4]" />
              <span className="text-[#E0E1DD] text-sm font-medium">Comprehensive Enterprise Solutions</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 section-title">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-[#778DA9] max-w-3xl mx-auto">
              From implementation to ongoing support, we provide end-to-end solutions
              that drive business growth and operational excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 border-y border-[#1B263B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '50+', label: 'Active Clients' },
              { icon: Zap, value: '100+', label: 'Projects Delivered' },
              { icon: Shield, value: '99%', label: 'Client Satisfaction' },
              { icon: Sparkles, value: '10+', label: 'Years Experience' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon size={32} className="text-[#1E88E5] mx-auto mb-3" />
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-[#778DA9] text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}
                  >
                    <service.icon size={32} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">{service.title}</h2>
                  <p className="text-[#778DA9] text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Benefit Highlight */}
                  <div className="bg-[#1B263B] rounded-xl p-4 mb-6 border border-[#415A77]/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#4CAF50]/20 flex items-center justify-center">
                        <CheckCircle2 size={20} className="text-[#4CAF50]" />
                      </div>
                      <p className="text-white font-medium">{service.benefits}</p>
                    </div>
                  </div>

                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
                  >
                    Get Started
                    <ArrowRight size={20} />
                  </a>
                </div>

                {/* Features Card */}
                <div className={`bg-[#1B263B] rounded-3xl p-8 border border-[#415A77]/20 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}>
                  <h3 className="text-xl font-semibold text-white mb-6">What's Included</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2 size={20} style={{ color: service.color }} />
                        <span className="text-[#E0E1DD]">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-[#0D1B2A] to-[#1B263B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-[#778DA9] text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help transform your business.
              Schedule a free consultation with our experts today.
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Schedule Free Consultation
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
