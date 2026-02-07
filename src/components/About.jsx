import { motion } from 'framer-motion'
import { Target, Lightbulb, Rocket, Award, Users, Globe } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to empowering businesses with technology that drives measurable results and sustainable growth.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Constantly exploring cutting-edge solutions to keep our clients ahead of the competition.'
    },
    {
      icon: Rocket,
      title: 'Results-Oriented',
      description: 'Every solution we deliver is designed to create tangible business value and ROI.'
    }
  ]

  const stats = [
    { icon: Award, value: '10+', label: 'Years of Excellence' },
    { icon: Users, value: '50+', label: 'Happy Clients' },
    { icon: Globe, value: '100+', label: 'Projects Completed' },
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#0D1B2A] to-[#1B263B] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#00BCD4] text-sm font-semibold uppercase tracking-widest mb-4">
              About SOOR Technologies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title leading-tight">
              Building the Future of
              <br />
              <span className="text-gradient">Enterprise Technology</span>
            </h2>
            <p className="text-[#778DA9] text-lg leading-relaxed mb-6">
              Founded in Kuwait City, SOOR Technologies has grown to become the region's most trusted
              Odoo partner. We combine deep technical expertise with a genuine passion for solving
              complex business challenges.
            </p>
            <p className="text-[#778DA9] text-lg leading-relaxed mb-8">
              Our team of certified professionals brings together decades of combined experience
              in ERP implementation, custom development, and digital transformation. We don't just
              implement software—we architect solutions that transform how businesses operate.
            </p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1E88E5]/10 border border-[#1E88E5]/20 flex items-center justify-center flex-shrink-0">
                    <value.icon size={24} className="text-[#1E88E5]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">{value.title}</h3>
                    <p className="text-[#778DA9] text-sm">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-[#1B263B] to-[#0D1B2A] rounded-3xl p-8 border border-[#415A77]/30 overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E88E5]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00BCD4]/10 rounded-full blur-3xl" />

              {/* Odoo Partner Badge */}
              <div className="relative z-10 text-center mb-8">
                <div className="inline-flex items-center gap-3 bg-[#714B67]/20 border border-[#714B67]/30 rounded-full px-6 py-3 mb-6">
                  <div className="w-8 h-8 bg-[#714B67] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">O</span>
                  </div>
                  <span className="text-white font-semibold">Official Odoo Partner</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Certified Excellence
                </h3>
                <p className="text-[#778DA9] max-w-sm mx-auto">
                  As an official Odoo partner, we have access to the latest features,
                  training, and support to deliver world-class solutions.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="relative z-10 grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="text-center p-4 bg-[#0D1B2A]/50 rounded-xl border border-[#415A77]/20"
                  >
                    <stat.icon size={24} className="text-[#1E88E5] mx-auto mb-2" />
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-[#778DA9] text-xs">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-2xl flex items-center justify-center shadow-xl shadow-[#1E88E5]/30"
            >
              <Award size={40} className="text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-[#00BCD4] to-[#0097A7] rounded-2xl flex items-center justify-center shadow-xl shadow-[#00BCD4]/30"
            >
              <Globe size={32} className="text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
