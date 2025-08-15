export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
}

export const staggerItem = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 }
}

export const slideInLeft = {
  initial: { opacity: 0, x: -80 },
  animate: { opacity: 1, x: 0 }
}

export const slideInRight = {
  initial: { opacity: 0, x: 80 },
  animate: { opacity: 1, x: 0 }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 }
}

export const pageTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
}

export const cardHover = {
  hover: {
    y: -12,
    scale: 1.03
  }
}

export const buttonHover = {
  hover: {
    scale: 1.05
  },
  tap: {
    scale: 0.98
  }
}

export const magneticHover = {
  hover: {
    scale: 1.02
  }
}

export const scrollReveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 }
}

// Fashion-specific animations
export const floatingElement = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

export const titleReveal = {
  initial: { opacity: 0, y: 60, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 }
}

export const imageParallax = {
  initial: { scale: 1.1, y: 0 },
  whileInView: { scale: 1, y: -20 }
}

export const textReveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 }
}

export const cardReveal = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 }
}

export const gradientShift = {
  animate: {
    background: [
      "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(45deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(45deg, #667eea 0%, #764ba2 100%)"
    ],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "linear"
    }
  }
}

export const shimmerEffect = {
  initial: { x: "-100%" },
  animate: { x: "100%" }
}

export const bounceIn = {
  initial: { opacity: 0, scale: 0.3 },
  animate: { opacity: 1, scale: 1 }
}

export const slideUpReveal = {
  initial: { opacity: 0, y: 100 },
  whileInView: { opacity: 1, y: 0 }
}

export const rotateIn = {
  initial: { opacity: 0, rotate: -180, scale: 0.5 },
  animate: { opacity: 1, rotate: 0, scale: 1 }
}

export const fadeInScale = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 }
}
