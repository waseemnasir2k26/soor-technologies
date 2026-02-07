import { motion } from 'framer-motion'
import {
  Target,
  Lightbulb,
  Rocket,
  Award,
  Users,
  Globe,
  Heart,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react'

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to empowering businesses with technology that drives measurable results and sustainable growth.',
      color: '#1E88E5'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Constantly exploring cutting-edge solutions to keep our clients ahead of the competition.',
      color: '#00BCD4'
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our success. We build lasting partnerships based on trust and mutual growth.',
      color: '#FF6B6B'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We operate with complete transparency, providing honest advice even when it\'s not the easy answer.',
      color: '#4CAF50'
    },
    {
      icon: Zap,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from code quality to customer service.',
      color: '#FF9800'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients, fostering open communication and shared ownership of success.',
      color: '#7C4DFF'
    }
  ]

  const team = [
    {
      name: 'Mohammed Al-Rashid',
      role: 'Founder & CEO',
      bio: 'With over 15 years in enterprise technology, Mohammed founded SOOR with a vision to bring world-class ERP solutions to Kuwait.',
    },
    {
      name: 'Sara Al-Mutairi',
      role: 'CTO',
      bio: 'Sara leads our technical team with expertise in Odoo development and system architecture.',
    },
    {
      name: 'Ahmed Hassan',
      role: 'Head of Consulting',
      bio: 'Ahmed brings strategic insight to every project, ensuring solutions align with business objectives.',
    },
    {
      name: 'Fatima Al-Khalid',
      role: 'Head of Support',
      bio: 'Fatima ensures our clients receive exceptional support with her customer-first approach.',
    }
  ]

  const milestones = [
    { year: '2014', title: 'Company Founded', description: 'SOOR Technologies was established in Kuwait City.' },
    { year: '2016', title: 'Odoo Partnership', description: 'Became an official Odoo partner.' },
    { year: '2018', title: '25+ Clients', description: 'Reached 25 enterprise clients milestone.' },
    { year: '2020', title: 'Regional Expansion', description: 'Extended services to GCC region.' },
    { year: '2022', title: '50+ Projects', description: 'Completed over 50 successful implementations.' },
    { year: '2024', title: 'Gold Partner', description: 'Achieved Odoo Gold Partner status.' }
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
              <Award size={16} className="text-[#00BCD4]" />
              <span className="text-[#E0E1DD] text-sm font-medium">Official Odoo Gold Partner</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 section-title">
              About <span className="text-gradient">SOOR Technologies</span>
            </h1>
            <p className="text-xl text-[#778DA9]">
              Building the future of enterprise technology in Kuwait and beyond.
              We transform businesses through innovation, expertise, and unwavering commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-[#1B263B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#1E88E5] text-sm font-semibold uppercase tracking-widest mb-4 block">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 section-title">
                From Vision to <span className="text-gradient">Reality</span>
              </h2>
              <div className="space-y-4 text-[#778DA9] text-lg leading-relaxed">
                <p>
                  Founded in 2014 in the heart of Kuwait City, SOOR Technologies was born from a simple
                  observation: businesses in the region deserved world-class technology solutions delivered
                  by a team that truly understood local needs.
                </p>
                <p>
                  What started as a small consultancy has grown into Kuwait's most trusted Odoo partner.
                  Today, we serve over 50 enterprise clients across diverse industries, from retail and
                  manufacturing to finance and logistics.
                </p>
                <p>
                  Our success is built on a foundation of technical excellence, genuine partnerships,
                  and an unwavering commitment to our clients' success. We don't just implement software—we
                  architect solutions that transform how businesses operate.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B263B] rounded-3xl p-8 border border-[#415A77]/30">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '10+', label: 'Years Experience' },
                    { value: '50+', label: 'Enterprise Clients' },
                    { value: '100+', label: 'Projects Completed' },
                    { value: '99%', label: 'Client Satisfaction' }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center p-4 bg-[#0D1B2A]/50 rounded-xl"
                    >
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <p className="text-[#778DA9] text-sm">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#714B67] to-[#5A3D54] rounded-2xl flex items-center justify-center shadow-xl"
              >
                <div className="text-center">
                  <span className="text-white font-bold text-2xl">O</span>
                  <p className="text-white/70 text-xs">Partner</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-3xl p-10"
            >
              <Target size={48} className="text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                To empower businesses in Kuwait and the GCC with innovative technology solutions
                that drive growth, efficiency, and competitive advantage. We are committed to
                delivering excellence in every project, building lasting partnerships, and
                contributing to the region's digital transformation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[#0F4C81] to-[#1E88E5] rounded-3xl p-10"
            >
              <Rocket size={48} className="text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                To be the most trusted technology partner in the Middle East, recognized for
                our innovation, integrity, and impact. We envision a future where every business,
                regardless of size, has access to enterprise-grade solutions that unlock their
                full potential.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#1B263B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#00BCD4] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white section-title">
              What <span className="text-gradient">Drives Us</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0D1B2A] rounded-2xl p-8 border border-[#415A77]/20 hover:border-[#1E88E5]/30 transition-all card-hover"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${value.color}20` }}
                >
                  <value.icon size={28} style={{ color: value.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-[#778DA9] leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#1E88E5] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white section-title">
              Key <span className="text-gradient">Milestones</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1E88E5] to-[#00BCD4]" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                    index % 2 === 0 ? '' : 'md:direction-rtl'
                  }`}
                >
                  <div className={`${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12 md:col-start-2'}`}>
                    <span className="text-[#1E88E5] text-3xl font-bold">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-white mt-2">{milestone.title}</h3>
                    <p className="text-[#778DA9] mt-2">{milestone.description}</p>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden md:flex absolute left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#1E88E5] border-4 border-[#0D1B2A]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-[#0D1B2A] to-[#1B263B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Partner with Us?
            </h2>
            <p className="text-[#778DA9] text-lg mb-8 max-w-2xl mx-auto">
              Join the growing list of successful businesses that have transformed
              their operations with SOOR Technologies.
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Get in Touch
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
