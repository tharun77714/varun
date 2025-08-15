"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Zap, Palette, Instagram, Award, Users, TrendingUp, Crown, Trophy, Sparkles, Heart, Camera, Target } from "lucide-react"
import LogoCloud from "@/components/LogoCloud"
import siteData from "@/content/site.json"
import Image from "next/image"
import { 
  titleReveal, 
  imageParallax, 
  textReveal, 
  cardReveal, 
  floatingElement, 
  bounceIn, 
  slideUpReveal,
  fadeInScale,
  rotateIn,
  shimmerEffect
} from "@/lib/animations"

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  const signatureAesthetics = [
    {
      title: "Street Luxe",
      description: "Where urban edge meets luxury sophistication",
      icon: Star,
      color: "from-purple-500 to-pink-500",
      gradient: "bg-gradient-to-br from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Editorial Edge",
      description: "High-fashion storytelling with street credibility",
      icon: Camera,
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Minimal Glam",
      description: "Less is more, but make it unforgettable",
      icon: Sparkles,
      color: "from-amber-500 to-orange-500",
      gradient: "bg-gradient-to-br from-amber-500/20 to-orange-500/20"
    }
  ]

  const achievements = [
    {
      title: "Royal Mr India 2024",
      description: "National pageant champion",
      icon: Crown,
      color: "from-yellow-400 to-orange-500",
      link: "https://www.instagram.com/reel/C11QsfJRsIh/?utm_source=ig_web_copy_link&igsh=ZXZyOXJ5c2FhMWF2",
      badge: "🏆 Champion"
    },
    {
      title: "Mr KLU 3x Winner",
      description: "Three-time university champion",
      icon: Trophy,
      color: "from-blue-400 to-purple-500",
      link: "https://www.instagram.com/reel/Cy2P-JOx73f/?utm_source=ig_web_copy_link&igsh=MjZtbDhrOGcyMHRk",
      badge: "🥇 Triple Crown"
    },
    {
      title: "Mr Andhra Pradesh 2024",
      description: "State-level champion",
      icon: Award,
      color: "from-green-400 to-blue-500",
      badge: "👑 State Winner"
    }
  ]

  const fashionStats = [
    { number: "250+", label: "Brand Collaborations", icon: Target },
    { number: "12M", label: "Monthly Reach", icon: TrendingUp },
    { number: "3x", label: "Award Winner", icon: Heart },
    { number: "100+", label: "Fashion Campaigns", icon: Camera }
  ]

  const personalInfo = {
    name: "Kothapalli Varun Chowdary",
    education: "BTech CSE Honors (2022-2026)",
    university: "KLU",
    interests: ["Cricket", "Gym", "Webinars"],
    instagram: "@varunchowdary_18",
    email: "varunchowdary17@gmail.com"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100" ref={containerRef}>
      {/* Hero Section with Enhanced Animations */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200"
          style={{ y, opacity }}
        />
        
        {/* Floating Decorative Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-xl"
          variants={floatingElement}
          animate="animate"
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-xl"
          variants={floatingElement}
          animate="animate"
          style={{ animationDelay: "1s" }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content with Enhanced Animations */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Animated Badge */}
              <motion.div
                className="mb-6"
                variants={bounceIn}
                initial="initial"
                animate="animate"
              >
                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
                  <Crown className="h-4 w-4" />
                  Royal Mr India 2024
                </span>
              </motion.div>

              {/* Main Title with Enhanced Animation */}
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-blue-900 mb-6 leading-tight"
                variants={titleReveal}
                initial="initial"
                animate="animate"
              >
                {personalInfo.name}
              </motion.h1>

              {/* Subtitle with Text Reveal */}
              <motion.p
                className="text-xl text-blue-700 mb-4"
                variants={textReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
              >
                {personalInfo.education} at {personalInfo.university}
              </motion.p>
              
              <motion.p
                className="text-lg text-blue-600 mb-8 max-w-lg mx-auto lg:mx-0"
                variants={textReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Fashion is a language. I speak fluently.
              </motion.p>

              {/* Enhanced CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                variants={slideUpReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
              >
                <Button asChild size="lg" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                  <Link href="/contact">
                    Book a Collaboration
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg">
                  <Link href="/achievements">
                    View Achievements
                  </Link>
                </Button>
              </motion.div>

              {/* Social Links with Hover Effects */}
              <motion.div
                className="flex items-center gap-6 justify-center lg:justify-start"
                variants={fadeInScale}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
              >
                <a 
                  href={`https://instagram.com/${personalInfo.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                  <span className="font-medium">{personalInfo.instagram}</span>
                </a>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-all duration-300 hover:scale-110"
                >
                  <span className="font-medium">{personalInfo.email}</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Enhanced Image Grid with Parallax Effects */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="grid grid-cols-2 gap-6 w-full">
                {/* Top Left Image */}
                <motion.div
                  className="relative h-72 rounded-2xl overflow-hidden shadow-2xl group"
                  variants={imageParallax}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/Screenshot 2025-08-14 155523.png"
                    alt="Fashion Portfolio - Royal Mr India"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold">Royal Mr India 2024</p>
                  </div>
                </motion.div>
                
                {/* Top Right Image */}
                <motion.div
                  className="relative h-72 rounded-2xl overflow-hidden shadow-2xl group"
                  variants={imageParallax}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.05, rotateY: -5 }}
                >
                  <Image
                    src="/Screenshot 2025-08-14 155654.png"
                    alt="Fashion Portfolio - Mr KLU"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold">Mr KLU 3x Winner</p>
                  </div>
                </motion.div>
                
                {/* Bottom Left Image */}
                <motion.div
                  className="relative h-72 rounded-2xl overflow-hidden shadow-2xl group"
                  variants={imageParallax}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <Image
                    src="/Screenshot 2025-08-14 155742.png"
                    alt="Fashion Portfolio - Mr Andhra Pradesh"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold">Mr Andhra Pradesh 2024</p>
                  </div>
                </motion.div>
                
                {/* Bottom Right Image */}
                <motion.div
                  className="relative h-72 rounded-2xl overflow-hidden shadow-2xl group"
                  variants={imageParallax}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05, rotateY: -5 }}
                >
                  <Image
                    src="/Screenshot 2025-08-14 155845.png"
                    alt="Fashion Portfolio - BTech CSE"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold">BTech CSE Honors</p>
                  </div>
                </motion.div>
              </div>
              
              {/* Enhanced Decorative Elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-80 animate-pulse"
                variants={floatingElement}
                animate="animate"
              />
              <motion.div 
                className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full opacity-60 animate-pulse"
                variants={floatingElement}
                animate="animate"
                style={{ animationDelay: "1.5s" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fashion Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-100 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Fashion Influence by Numbers
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              Impactful collaborations and measurable success in the fashion industry
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {fashionStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  className="text-center group"
                  variants={cardReveal}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <IconComponent className="h-10 w-10 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-display font-bold text-blue-900 mb-2">
                    {stat.number}
                  </div>
                  <p className="text-blue-700 font-medium">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Achievements Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Crowned Achievements
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              From university champion to national title holder
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <motion.div
                  key={achievement.title}
                  className="group relative bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                  variants={cardReveal}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.03 }}
                >
                  {/* Shimmer Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    variants={shimmerEffect}
                    initial="initial"
                    animate="animate"
                  />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {achievement.badge}
                    </span>
                  </div>

                  {achievement.link && (
                    <a 
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-4 left-4 text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-blue-900 mb-4">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-blue-700 leading-relaxed">
                    {achievement.description}
                  </p>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Personal Interests Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Beyond the Crown
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              A multi-talented individual with diverse interests and passions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {personalInfo.interests.map((interest, index) => (
              <motion.div
                key={interest}
                className="group relative bg-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                variants={cardReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.03 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {interest === "Cricket" && <span className="text-2xl">🏏</span>}
                  {interest === "Gym" && <span className="text-2xl">💪</span>}
                  {interest === "Webinars" && <span className="text-2xl">🎤</span>}
                </div>
                
                <h3 className="text-2xl font-display font-bold text-blue-900 mb-4">
                  {interest}
                </h3>
                
                <p className="text-blue-700 leading-relaxed">
                  {interest === "Cricket" && "Passionate about the sport and maintaining peak physical fitness"}
                  {interest === "Gym" && "Dedicated to fitness and maintaining a healthy lifestyle"}
                  {interest === "Webinars" && "Sharing knowledge and insights through digital platforms"}
                </p>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced As Seen In Section */}
      <section className="py-20 bg-gradient-to-r from-blue-200 to-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-display font-bold text-blue-900 mb-4">
              As Seen In
            </h2>
            <p className="text-lg text-blue-700">
              Trusted by leading fashion brands worldwide
            </p>
          </motion.div>
          
          <motion.div
            variants={fadeInScale}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <LogoCloud brands={siteData.collaborations.brands} className="py-8" />
          </motion.div>
        </div>
      </section>

      {/* Enhanced Signature Aesthetic Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Signature Aesthetic
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              Three distinct style pillars that define my approach to fashion influence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {signatureAesthetics.map((aesthetic, index) => {
              const IconComponent = aesthetic.icon
              return (
                <motion.div
                  key={aesthetic.title}
                  className="group relative bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                  variants={cardReveal}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.03 }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${aesthetic.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-blue-900 mb-4">
                    {aesthetic.title}
                  </h3>
                  
                  <p className="text-blue-700 leading-relaxed">
                    {aesthetic.description}
                  </p>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
