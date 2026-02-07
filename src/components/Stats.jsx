import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { TrendingUp, Users, Award, Clock } from 'lucide-react'

const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isInView])

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        onUpdate: (v) => setDisplayValue(Math.floor(v)),
      })
      return () => controls.stop()
    }
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  )
}

const Stats = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: 30,
      suffix: '%',
      label: 'Average Efficiency Increase',
      description: 'Our clients experience significant productivity gains after implementing our solutions.',
      color: '#1E88E5'
    },
    {
      icon: Users,
      value: 50,
      suffix: '+',
      label: 'Enterprise Clients',
      description: 'Trusted by leading organizations across Kuwait and the GCC region.',
      color: '#00BCD4'
    },
    {
      icon: Award,
      value: 100,
      suffix: '+',
      label: 'Successful Projects',
      description: 'A proven track record of delivering complex enterprise solutions on time.',
      color: '#0F4C81'
    },
    {
      icon: Clock,
      value: 99,
      suffix: '%',
      label: 'Client Satisfaction',
      description: 'Our commitment to excellence reflects in our exceptional client retention rate.',
      color: '#4CAF50'
    }
  ]

  return (
    <section className="py-24 bg-[#1B263B] relative overflow-hidden">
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
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            Numbers That
            <span className="text-gradient"> Speak Results</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            Our success is measured by the success of our clients. Here's the impact
            we've made on businesses across the region.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-[#0D1B2A] rounded-2xl p-8 border border-[#415A77]/20 hover:border-[#1E88E5]/30 transition-all duration-300 h-full">
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon size={32} style={{ color: stat.color }} />
                </div>

                {/* Value */}
                <p className="text-5xl font-bold text-white mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>

                {/* Label */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-[#778DA9] text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Decorative Line */}
                <div
                  className="absolute bottom-0 left-0 h-1 rounded-b-2xl transition-all duration-300 group-hover:w-full w-0"
                  style={{ backgroundColor: stat.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-[#0D1B2A] rounded-2xl p-6 border border-[#415A77]/20">
            <div className="text-left">
              <p className="text-white font-semibold text-lg">Ready to join our success stories?</p>
              <p className="text-[#778DA9] text-sm">Let's discuss how we can transform your business.</p>
            </div>
            <motion.a
              href="#contact"
              className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Now
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
