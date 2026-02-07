import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      quote: "SOOR Technologies transformed our entire operation. Their Odoo implementation reduced our processing time by 40% and gave us real-time visibility across all departments. The team's expertise and dedication exceeded our expectations.",
      author: 'Ahmed Al-Sabah',
      position: 'CEO',
      company: 'Kuwait Trading Co.',
      rating: 5,
      image: null
    },
    {
      quote: "Working with SOOR was a game-changer for our retail business. They understood our unique challenges and delivered a customized solution that integrated our inventory, sales, and customer management seamlessly.",
      author: 'Fatima Al-Rashid',
      position: 'Operations Director',
      company: 'Gulf Retail Group',
      rating: 5,
      image: null
    },
    {
      quote: "The level of support we receive from SOOR is exceptional. They don't just implement and leave—they're true partners in our growth. Their 24/7 support has been invaluable for our 24-hour operations.",
      author: 'Mohammad Al-Mutairi',
      position: 'IT Manager',
      company: 'Kuwait Logistics Solutions',
      rating: 5,
      image: null
    },
    {
      quote: "SOOR's strategic consulting helped us identify inefficiencies we didn't even know existed. Their data migration was flawless, and the training they provided ensured our team was productive from day one.",
      author: 'Sara Al-Khalid',
      position: 'Finance Director',
      company: 'Al-Khalid Investments',
      rating: 5,
      image: null
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1E88E5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00BCD4]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#00BCD4] text-sm font-semibold uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 section-title">
            What Our Clients
            <span className="text-gradient"> Say</span>
          </h2>
          <p className="text-[#778DA9] text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what business leaders across Kuwait
            have to say about working with SOOR Technologies.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="relative bg-gradient-to-br from-[#1B263B] to-[#0D1B2A] rounded-3xl p-8 md:p-12 border border-[#415A77]/30">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] flex items-center justify-center opacity-20">
              <Quote size={32} className="text-white" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8 font-medium">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[currentIndex].author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">
                      {testimonials[currentIndex].author}
                    </p>
                    <p className="text-[#778DA9]">
                      {testimonials[currentIndex].position}, {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="absolute bottom-8 right-8 flex gap-3">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-[#1B263B] border border-[#415A77]/30 flex items-center justify-center text-white hover:bg-[#1E88E5] hover:border-[#1E88E5] transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-[#1B263B] border border-[#415A77]/30 flex items-center justify-center text-white hover:bg-[#1E88E5] hover:border-[#1E88E5] transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#1E88E5] w-8'
                    : 'bg-[#415A77] hover:bg-[#778DA9]'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-center text-[#778DA9] text-sm uppercase tracking-widest mb-8">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {['Enterprise A', 'Corp B', 'Group C', 'Holdings D', 'Industries E'].map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-[#415A77] font-bold text-xl hover:text-[#778DA9] transition-colors cursor-default"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
