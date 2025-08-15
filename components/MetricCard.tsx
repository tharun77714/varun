"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { formatNumber } from "@/lib/utils"

interface MetricCardProps {
  value: string | number
  label: string
  prefix?: string
  suffix?: string
  className?: string
}

export default function MetricCard({ value, label, prefix = "", suffix = "", className }: MetricCardProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      const numericValue = typeof value === "string" ? parseInt(value.replace(/\D/g, "")) : value
      const duration = 2000
      const increment = numericValue / (duration / 16)
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          setCount(numericValue)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, 16)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      className={`text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/20 hover:border-brand-gold/30 transition-all duration-300 hover:shadow-lg ${className || ""}`}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div 
        className="text-4xl md:text-5xl font-display font-bold text-brand-gold mb-2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {prefix}{formatNumber(count)}{suffix}
      </motion.div>
      <motion.p 
        className="text-lg text-gray-600 dark:text-gray-400 font-medium"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {label}
      </motion.p>
    </motion.div>
  )
}
