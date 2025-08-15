"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, Leaf, Sparkles, Users, ChevronLeft, ChevronRight, Crown, Trophy, GraduationCap, Activity, Dumbbell, Video, Instagram, Mail, Award } from "lucide-react"

export default function PersonalPage() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0)

  const nextQuote = () => {
    setCurrentQuoteIndex((prev) => 
      prev === quotes.length - 1 ? 0 : prev + 1
    )
  }

  const prevQuote = () => {
    setCurrentQuoteIndex((prev) => 
      prev === 0 ? quotes.length - 1 : prev - 1
    )
  }

  const personalInfo = {
    name: "Kothapalli Varun Chowdary",
    education: "BTech CSE Honors (2022-2026)",
    university: "KLU",
    instagram: "@varunchowdary_18",
    email: "varunchowdary17@gmail.com",
    bio: "I'm a multi-talented individual who has achieved success in both academics and pageantry. My journey from being a university champion to winning the prestigious Royal Mr India 2024 title has taught me the importance of dedication, discipline, and believing in oneself. I believe that true success comes from balancing multiple passions - whether it's pursuing my engineering degree, maintaining peak physical fitness, or representing my state and country on national platforms. My achievements are a testament to the fact that with hard work and determination, you can excel in multiple domains simultaneously.",
    signature: "— Kothapalli Varun Chowdary"
  }

  const achievements = [
    {
      title: "Royal Mr India 2024",
      description: "National pageant champion",
      icon: Crown,
      color: "from-yellow-400 to-orange-500",
      link: "https://www.instagram.com/reel/C11QsfJRsIh/?utm_source=ig_web_copy_link&igsh=ZXZyOXJ5c2FhMWF2"
    },
    {
      title: "Mr KLU 3x Winner",
      description: "Three-time university champion",
      icon: Trophy,
      color: "from-blue-400 to-purple-500",
      link: "https://www.instagram.com/reel/Cy2P-JOx73f/?utm_source=ig_web_copy_link&igsh=MjZtbDhrOGcyMHRk"
    },
    {
      title: "Mr Andhra Pradesh 2024",
      description: "State-level champion",
      icon: Award,
      color: "from-green-400 to-blue-500"
    }
  ]

  const interests = [
          {
        title: "Cricket",
        description: "Passionate about the sport and maintaining peak physical fitness. Cricket has taught me teamwork, strategy, and the importance of staying focused under pressure.",
        icon: Activity,
        color: "from-green-400 to-blue-500"
      },
    {
      title: "Gym",
      description: "Dedicated to fitness and maintaining a healthy lifestyle. Regular workouts help me stay disciplined and maintain the physical appearance required for pageantry.",
      icon: Dumbbell,
      color: "from-red-400 to-orange-500"
    },
    {
      title: "Webinars",
      description: "Sharing knowledge and insights through digital platforms. I believe in continuous learning and helping others grow through my experiences.",
      icon: Video,
      color: "from-purple-400 to-pink-500"
    }
  ]

  const values = [
    {
      title: "Dedication",
      description: "Every achievement reflects my commitment to excellence and continuous improvement",
      icon: Heart
    },
    {
      title: "Discipline",
      description: "Maintaining focus and consistency across all areas of life",
      icon: Leaf
    },
    {
      title: "Determination",
      description: "Pushing boundaries and never giving up on my goals",
      icon: Sparkles
    },
    {
      title: "Balance",
      description: "Successfully managing academics, fitness, and pageantry",
      icon: Users
    }
  ]

  const quotes = [
    {
      text: "Success is not about being the best, it's about being better than you were yesterday.",
      context: "My philosophy on continuous improvement"
    },
    {
      text: "The crown is not just a symbol of beauty, it's a symbol of responsibility and leadership.",
      context: "What winning Royal Mr India 2024 taught me"
    },
    {
      text: "Education and passion can coexist perfectly - you just need to manage your time wisely.",
      context: "Balancing academics with pageantry"
    }
  ]

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-blue-900 mb-6">
              The Person Behind the Crown
            </h1>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              Discover the story, values, and multi-faceted personality of Kothapalli Varun Chowdary
            </p>
          </motion.div>

          {/* Personal Info Card */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-center mb-6">
              <h2 className="text-3xl font-display font-bold text-blue-900 mb-2">
                {personalInfo.name}
              </h2>
              <p className="text-xl text-blue-700 mb-4">
                {personalInfo.education} at {personalInfo.university}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href={`https://instagram.com/${personalInfo.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-colors bg-blue-50 px-4 py-2 rounded-lg"
              >
                <Instagram className="h-5 w-5" />
                <span className="font-medium">{personalInfo.instagram}</span>
              </a>
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-colors bg-blue-50 px-4 py-2 rounded-lg"
              >
                <Mail className="h-5 w-5" />
                <span className="font-medium">{personalInfo.email}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-blue-900 mb-6">
                My Story
              </h2>
              <p className="text-lg text-blue-700 leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              <p className="text-xl font-display font-semibold text-blue-600">
                {personalInfo.signature}
              </p>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-full h-[500px] bg-gradient-to-br from-blue-500/20 via-transparent to-blue-500/10 rounded-3xl border-2 border-dashed border-blue-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown className="h-8 w-8 text-blue-500" />
                  </div>
                  <p className="text-blue-500 font-medium text-lg">
                    Royal Mr India 2024
                  </p>
                  <p className="text-blue-500/60 text-sm mt-2">
                    National Champion
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Major Achievements
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              A timeline of success from university level to national recognition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <motion.div
                  key={achievement.title}
                  className="group relative bg-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  {achievement.link && (
                    <a 
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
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

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Core Values
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              The principles that guide my journey and define my character
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <motion.div
                  key={value.title}
                  className="group text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-blue-900 mb-3">
                    {value.title}
                  </h3>
                  
                  <p className="text-blue-700 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 bg-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Beyond the Crown
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              A multi-talented individual with diverse interests and passions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {interests.map((interest, index) => {
              const IconComponent = interest.icon
              return (
                <motion.div
                  key={interest.title}
                  className="group relative bg-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${interest.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-blue-900 mb-4">
                    {interest.title}
                  </h3>
                  
                  <p className="text-blue-700 leading-relaxed">
                    {interest.description}
                  </p>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Words of Wisdom
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              Personal insights and philosophies that guide my journey
            </p>
          </motion.div>

          <motion.div
            className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-12 border border-blue-200"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <blockquote className="text-2xl md:text-3xl font-display font-medium text-blue-900 mb-6 leading-relaxed">
                "{quotes[currentQuoteIndex].text}"
              </blockquote>
              
              <cite className="not-italic text-lg text-blue-700">
                {quotes[currentQuoteIndex].context}
              </cite>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute inset-y-0 left-4 flex items-center">
              <button
                onClick={prevQuote}
                className="w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors shadow-lg"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            </div>
            
            <div className="absolute inset-y-0 right-4 flex items-center">
              <button
                onClick={nextQuote}
                className="w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors shadow-lg"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
