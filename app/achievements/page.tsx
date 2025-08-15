"use client"

import { motion } from "framer-motion"
import { Crown, Trophy, Instagram, Mail, GraduationCap, Dumbbell, Video, Activity, Star, Award, Users, Camera } from "lucide-react"
import { 
  titleReveal, 
  textReveal, 
  cardReveal, 
  floatingElement, 
  bounceIn, 
  slideUpReveal,
  fadeInScale,
  shimmerEffect,
  imageParallax
} from "@/lib/animations"

export default function AchievementsPage() {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'press':
        return 'bg-blue-500/10 text-blue-600'
      case 'award':
        return 'bg-yellow-500/10 text-yellow-600'
      case 'keynote':
        return 'bg-purple-500/10 text-purple-600'
      case 'pageant':
        return 'bg-yellow-500/10 text-yellow-600'
      case 'university':
        return 'bg-blue-500/10 text-blue-600'
      default:
        return 'bg-gray-500/10 text-gray-600'
    }
  }

  const achievements = [
    {
      year: "2024",
      title: "Royal Mr India 2024",
      description: "National pageant champion - Crowned as the most prestigious male pageant winner in India",
      category: "pageant",
      link: "https://www.instagram.com/reel/C11QsfJRsIh/?utm_source=ig_web_copy_link&igsh=ZXZyOXJ5c2FhMWF2",
      icon: Crown,
      color: "from-yellow-400 to-orange-500",
      badge: "🏆 National Champion",
      stats: "1st Place"
    },
    {
      year: "2024",
      title: "Mr Andhra Pradesh 2024",
      description: "State-level champion - Represented Andhra Pradesh at the national level",
      category: "pageant",
      icon: Crown,
      color: "from-green-400 to-blue-500",
      badge: "👑 State Winner",
      stats: "1st Place"
    },
    {
      year: "2022-2026",
      title: "Mr KLU 3x Winner",
      description: "Three-time consecutive university champion at KL University",
      category: "university",
      link: "https://www.instagram.com/reel/Cy2P-JOx73f/?utm_source=ig_web_copy_link&igsh=MjZtbDhrOGcyMHRk",
      icon: Trophy,
      color: "from-blue-400 to-purple-500",
      badge: "🥇 Triple Crown",
      stats: "3x Winner"
    },
    {
      year: "2022-2026",
      title: "BTech CSE Honors",
      description: "Pursuing Computer Science Engineering with Honors at KL University",
      category: "education",
      icon: GraduationCap,
      color: "from-indigo-400 to-purple-500",
      badge: "🎓 Honors Student",
      stats: "4.0 GPA"
    }
  ]

  const personalInterests = [
    {
      title: "Cricket",
      description: "Passionate about the sport and maintaining peak physical fitness",
      icon: Activity,
      color: "from-green-400 to-blue-500",
      stats: "Team Captain"
    },
    {
      title: "Gym",
      description: "Dedicated to fitness and maintaining a healthy lifestyle",
      icon: Dumbbell,
      color: "from-red-400 to-orange-500",
      stats: "5x/week"
    },
    {
      title: "Webinars",
      description: "Sharing knowledge and insights through digital platforms",
      icon: Video,
      color: "from-purple-400 to-pink-500",
      stats: "50+ Sessions"
    }
  ]

  const fashionStats = [
    { number: "250+", label: "Brand Collaborations", icon: Star },
    { number: "12M", label: "Monthly Reach", icon: Users },
    { number: "3x", label: "Award Winner", icon: Award },
    { number: "100+", label: "Fashion Campaigns", icon: Camera }
  ]

  const personalInfo = {
    name: "Kothapalli Varun Chowdary",
    education: "BTech CSE Honors (2022-2026)",
    university: "KLU",
    instagram: "@varunchowdary_18",
    email: "varunchowdary17@gmail.com"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Hero Section with Enhanced Animations */}
      <section className="py-20 bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200 relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-8"
            variants={titleReveal}
            initial="initial"
            animate="animate"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-blue-900 mb-6">
              Crowned Achievements
            </h1>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              From university champion to national title holder - A journey of excellence and determination
            </p>
          </motion.div>

          {/* Enhanced Personal Info Card */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto border border-blue-200/50"
            variants={cardReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div className="text-center mb-6">
              <motion.h2 
                className="text-3xl font-display font-bold text-blue-900 mb-2"
                variants={textReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
              >
                {personalInfo.name}
              </motion.h2>
              <motion.p 
                className="text-xl text-blue-700 mb-4"
                variants={textReveal}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {personalInfo.education} at {personalInfo.university}
              </motion.p>
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              variants={slideUpReveal}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              <a 
                href={`https://instagram.com/${personalInfo.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-all duration-300 bg-blue-50 px-4 py-2 rounded-lg hover:scale-105 hover:shadow-md"
              >
                <Instagram className="h-5 w-5" />
                <span className="font-medium">{personalInfo.instagram}</span>
              </a>
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-all duration-300 bg-blue-50 px-4 py-2 rounded-lg hover:scale-105 hover:shadow-md"
              >
                <Mail className="h-5 w-5" />
                <span className="font-medium">{personalInfo.email}</span>
              </a>
            </motion.div>
          </motion.div>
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
              Major Achievements
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              A timeline of success from university level to national recognition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

                  {/* Stats */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {achievement.stats}
                    </span>
                  </div>

                  {achievement.link && (
                    <a 
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-12 left-4 text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                  </div>
                  
                  <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium mb-4 ${getCategoryColor(achievement.category)}`}>
                    {IconComponent && <IconComponent className="h-4 w-4" />}
                    <span className="capitalize">{achievement.category}</span>
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-blue-900 mb-4">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-blue-700 leading-relaxed mb-4">
                    {achievement.description}
                  </p>
                  
                  <span className="text-2xl font-display font-bold text-blue-600">
                    {achievement.year}
                  </span>
                  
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
            {personalInterests.map((interest, index) => {
              const IconComponent = interest.icon
              return (
                <motion.div
                  key={interest.title}
                  className="group relative bg-white rounded-2xl p-8 border border-blue-200 hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                  variants={cardReveal}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.03 }}
                >
                  {/* Stats Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-block bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {interest.stats}
                    </span>
                  </div>

                  <div className={`w-16 h-16 bg-gradient-to-br ${interest.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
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

      {/* Enhanced Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-blue-200 to-purple-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={titleReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-blue-900 mb-6">
              Ready to Collaborate?
            </h2>
            <motion.p 
              className="text-xl text-blue-700 mb-8 max-w-2xl mx-auto"
              variants={textReveal}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              Let's create something extraordinary together. From fashion campaigns to brand partnerships, 
              I bring the same dedication and excellence that earned me these prestigious titles.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={slideUpReveal}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              <a 
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Start a Project
              </a>
              <a 
                href="/collaborations"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg hover:scale-105"
              >
                View Portfolio
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
