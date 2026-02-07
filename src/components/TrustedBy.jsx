import { motion } from 'framer-motion'

const TrustedBy = () => {
  // Placeholder company names - these would be actual client logos
  const companies = [
    'Kuwait Finance House',
    'National Bank of Kuwait',
    'Zain Kuwait',
    'Agility',
    'KIPCO',
    'Al Ahli Bank',
  ]

  return (
    <section className="py-16 bg-[#0D1B2A] border-y border-[#1B263B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[#778DA9] text-sm font-medium uppercase tracking-widest mb-10"
        >
          Trusted by Leading Organizations in Kuwait
        </motion.p>

        <div className="relative overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0D1B2A] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0D1B2A] to-transparent z-10" />

          {/* Scrolling Companies */}
          <motion.div
            className="flex items-center gap-16"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-8 py-4 bg-[#1B263B]/50 rounded-lg border border-[#415A77]/20"
              >
                <span className="text-[#778DA9] font-semibold text-lg whitespace-nowrap">
                  {company}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TrustedBy
