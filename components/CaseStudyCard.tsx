import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cardHover } from "@/lib/animations"

interface CaseStudyCardProps {
  slug: string
  title: string
  brand: string
  goals: string
  heroStat: string
  outcomes: string[]
}

export default function CaseStudyCard({ 
  slug, 
  title, 
  brand, 
  goals, 
  heroStat, 
  outcomes 
}: CaseStudyCardProps) {
  return (
    <motion.div
      className="group relative bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/20 hover:border-brand-gold/30 transition-all duration-300 overflow-hidden"
      variants={cardHover}
      whileHover="hover"
      style={{ perspective: "1000px" }}
    >
      {/* Shimmer border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <span className="text-sm font-medium text-brand-gold bg-brand-gold/10 px-3 py-1 rounded-full">
            {brand}
          </span>
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ x: 20 }}
            whileHover={{ x: 0 }}
          >
            <ArrowRight className="h-5 w-5 text-brand-gold" />
          </motion.div>
        </div>

        <h3 className="text-2xl font-display font-bold text-brand-dark dark:text-brand-light mb-3 group-hover:text-brand-gold transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {goals}
        </p>

        <div className="mb-6">
          <div className="text-3xl font-display font-bold text-brand-gold mb-2">
            {heroStat}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500">
            Key Result
          </div>
        </div>

        <ul className="space-y-2 mb-6">
          {outcomes.slice(0, 3).map((outcome, index) => (
            <li key={index} className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-2 flex-shrink-0" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {outcome}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href={`/collaborations/${slug}`}
          className="inline-flex items-center text-brand-gold hover:text-brand-gold/80 font-medium transition-colors duration-200"
        >
          Read Case Study
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
    </motion.div>
  )
}
