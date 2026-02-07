import { motion } from 'framer-motion'
import { Search, Lightbulb, Code, Rocket, HeadphonesIcon, ArrowRight } from 'lucide-react'

const Process = () => {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Discovery & Analysis',
      description: 'We dive deep into your business processes, challenges, and goals to understand exactly what you need.',
      details: ['Stakeholder interviews', 'Process mapping', 'Requirements gathering', 'Gap analysis'],
      color: '#1E88E5'
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Strategy & Planning',
      description: 'Our experts design a comprehensive implementation roadmap tailored to your specific requirements.',
      details: ['Solution architecture', 'Timeline planning', 'Resource allocation', 'Risk assessment'],
      color: '#00BCD4'
    },
    {
      number: '03',
      icon: Code,
      title: 'Development & Configuration',
      description: 'We build and configure your solution with meticulous attention to detail and best practices.',
      details: ['Custom development', 'System configuration', 'Integration setup', 'Quality assurance'],
      color: '#0F4C81'
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Deployment & Training',
      description: 'Seamless go-live with comprehensive training to ensure your team is ready from day one.',
      details: ['Data migration', 'User training', 'Go-live support', 'Performance optimization'],
      color: '#4CAF50'
    },
    {
      number: '05',
      icon: HeadphonesIcon,
      title: 'Ongoing Support',
      description: 'Continuous partnership to ensure your systems evolve with your growing business needs.',
      details: ['24/7 support', 'Regular updates', 'Performance monitoring', 'Strategic consulting'],
      color: '#FF9800'
    }
  ]

  return (
    <section id="process" className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#1E88E5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-[#00BCD4]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block text-[#00BCD4] text-sm font-semibold uppercase tracking-widest mb-4">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            From Concept to
            <span className="text-gradient"> Completion</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            Our proven methodology ensures successful project delivery with
            minimal disruption to your business operations.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1E88E5] via-[#00BCD4] to-[#FF9800]" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 0 ? '' : 'lg:direction-rtl'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:col-start-2 lg:pl-16'}`}>
                  <div className={`${index % 2 === 0 ? 'lg:ml-auto' : ''} max-w-lg`}>
                    {/* Step Number */}
                    <span
                      className="text-6xl font-bold opacity-20"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>

                    {/* Mobile Icon */}
                    <div
                      className="lg:hidden w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <step.icon size={28} style={{ color: step.color }} />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-[#778DA9] mb-6 leading-relaxed">{step.description}</p>

                    {/* Details */}
                    <ul className={`grid grid-cols-2 gap-3 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      {step.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-sm text-[#E0E1DD]"
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: step.color }}
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Desktop Icon Node */}
                <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl"
                    style={{
                      backgroundColor: step.color,
                      boxShadow: `0 0 40px ${step.color}40`
                    }}
                  >
                    <step.icon size={28} className="text-white" />
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}`} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Your Project
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Process
