"use client"

import { motion } from "framer-motion"
import { useRef, useEffect, useState } from "react"

interface LogoCloudProps {
  brands: string[]
  className?: string
}

export default function LogoCloud({ brands, className }: LogoCloudProps) {
  const [isHovered, setIsHovered] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div 
      className={`relative overflow-hidden ${className || ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={containerRef}
        className="flex space-x-16 items-center"
        animate={{
          x: isHovered ? 0 : -1000
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop"
        }}
      >
        {/* First set of brands */}
        {brands.map((brand, index) => (
          <div
            key={`first-${index}`}
            className="flex-shrink-0 text-2xl font-bold text-gray-300 hover:text-yellow-500 transition-colors duration-300"
          >
            {brand}
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {brands.map((brand, index) => (
          <div
            key={`second-${index}`}
            className="flex-shrink-0 text-2xl font-bold text-gray-300 hover:text-yellow-500 transition-colors duration-300"
          >
            {brand}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
