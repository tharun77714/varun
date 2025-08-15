import { motion } from "framer-motion"
import { scrollReveal } from "@/lib/animations"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export default function SectionHeader({ title, subtitle, className }: SectionHeaderProps) {
  return (
    <motion.div 
      className={`text-center mb-16 ${className || ""}`}
      variants={scrollReveal}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      <motion.h2 
        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-brand-dark dark:text-brand-light mb-6"
        variants={scrollReveal}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
          variants={scrollReveal}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
