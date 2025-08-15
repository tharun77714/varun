"use client"

import { motion } from "framer-motion"
import { Check, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import SectionHeader from "@/components/SectionHeader"
import siteData from "@/content/site.json"

export default function PromotionsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-light via-white to-gray-100 dark:from-brand-dark dark:via-gray-900 dark:to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Services & Packages"
            subtitle="Strategic collaboration packages designed to maximize your brand's impact and reach"
          />
        </div>
      </section>

      {/* Promo Banner */}
      {siteData.promotions.promo.active && (
        <section className="py-8 bg-gradient-to-r from-brand-gold to-amber-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-white font-semibold text-lg md:text-xl">
                {siteData.promotions.promo.message}
              </p>
              <p className="text-white/90 text-sm mt-2">
                Offer ends {new Date(siteData.promotions.promo.endDate).toLocaleDateString()}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Packages Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
              Collaboration Packages
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Choose the package that best fits your brand's goals and budget
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.promotions.packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                className={`relative bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 transition-all duration-300 ${
                  pkg.popular 
                    ? 'border-brand-gold shadow-2xl shadow-brand-gold/20 scale-105' 
                    : 'border-gray-200/20 hover:border-brand-gold/30'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-brand-gold text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Star className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Package Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-display font-bold text-brand-dark dark:text-brand-light mb-4">
                    {pkg.name}
                  </h3>
                  <div className="text-4xl font-display font-bold text-brand-gold mb-2">
                    {pkg.price}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {pkg.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="mb-8">
                  <h4 className="font-semibold text-brand-dark dark:text-brand-light mb-4">
                    What's Included:
                  </h4>
                  <ul className="space-y-3">
                    {pkg.deliverables.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-brand-gold mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-400 text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-brand-dark dark:text-brand-light">
                      {pkg.estimatedReach}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Estimated Reach
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-brand-dark dark:text-brand-light">
                      {pkg.turnaroundTime}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Turnaround
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  asChild 
                  className="w-full group"
                  size="lg"
                >
                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Request Booking
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.a>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Everything you need to know about working with The Fashion Maverick
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {siteData.promotions.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/20 px-6"
                >
                  <AccordionTrigger className="text-left font-semibold text-brand-dark dark:text-brand-light hover:text-brand-gold transition-colors duration-200">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and find the perfect collaboration package for your brand.
            </p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button asChild size="lg" className="group">
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.a>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <motion.a
                  href="/collaborations"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Case Studies
                </motion.a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
