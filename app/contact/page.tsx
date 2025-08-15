"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Instagram, Download, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionHeader from "@/components/SectionHeader"
import siteData from "@/content/site.json"

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  brand: z.string().min(2, "Brand/Company name is required"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof formSchema>

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log("Form submitted:", data)
    setIsSubmitted(true)
    reset()
    setIsSubmitting(false)
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-light via-white to-gray-100 dark:from-brand-dark dark:via-gray-900 dark:to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Let's Collaborate"
            subtitle="Ready to bring your brand vision to life? Let's discuss your project and create something amazing together."
          />
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
                Project Details
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Tell us about your project, goals, and vision. We'll get back to you within {siteData.contact.responseTime}.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {siteData.contact.formFields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-brand-dark dark:text-brand-light mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    
                    {field.type === "textarea" ? (
                      <textarea
                        {...register(field.name as keyof FormData)}
                        placeholder={field.placeholder}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all duration-200"
                      />
                    ) : field.type === "select" ? (
                      <select
                        {...register(field.name as keyof FormData)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select {field.label.toLowerCase()}</option>
                        {field.options?.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        {...register(field.name as keyof FormData)}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all duration-200"
                      />
                    )}
                    
                    {errors[field.name as keyof FormData] && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors[field.name as keyof FormData]?.message}
                      </p>
                    )}
                  </div>
                ))}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group"
                  size="lg"
                >
                  {isSubmitting ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                    />
                  ) : (
                    <>
                      Send Message
                      <motion.svg
                        className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </motion.svg>
                    </>
                  )}
                </Button>

                {/* Success Message */}
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <p className="text-green-800 dark:text-green-200 font-medium">
                      Thank you! Your message has been sent. We'll get back to you within {siteData.contact.responseTime}.
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
                Get in Touch
              </h2>
              
              {/* Social Links */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-brand-dark dark:text-brand-light mb-4">
                  Connect on Social
                </h3>
                {siteData.contact.socialLinks.map((social) => (
                  <motion.a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-3 px-6 py-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200/20 hover:border-brand-gold/30 transition-all duration-300 hover:scale-105"
                    whileHover={{ y: -4 }}
                  >
                    <Instagram className="h-6 w-6 text-brand-gold" />
                    <div className="text-left">
                      <div className="font-semibold text-brand-dark dark:text-brand-light">
                        {social.platform}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {social.handle}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Media Kit */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-brand-dark dark:text-brand-light mb-4">
                  Media Kit
                </h3>
                <motion.a
                  href="/media-kit.pdf"
                  download
                  className="inline-flex items-center space-x-3 px-6 py-4 bg-brand-gold text-white rounded-xl hover:bg-brand-gold/90 transition-all duration-300 hover:scale-105"
                  whileHover={{ y: -4 }}
                >
                  <Download className="h-6 w-6" />
                  <span className="font-semibold">Download Media Kit</span>
                </motion.a>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Press photos, bio, and brand guidelines
                </p>
              </div>

              {/* Response Time */}
              <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200/20">
                <h3 className="font-semibold text-brand-dark dark:text-brand-light mb-2">
                  Response Time
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  We typically respond to all inquiries within {siteData.contact.responseTime}. For urgent projects, please mention this in your message.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark dark:text-brand-light mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's create something extraordinary together. Your vision + our expertise = unstoppable results.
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
                  href="/promotions"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Packages
                  <motion.svg
                    className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </motion.svg>
                </motion.a>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <motion.a
                  href="/collaborations"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  See Our Work
                </motion.a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
