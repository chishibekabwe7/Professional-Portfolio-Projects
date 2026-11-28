"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react"
import { useForm } from "react-hook-form"
import { useState } from "react"
import { getEmailValidationForReactHookForm } from "@/lib/validation"

interface FormData {
  email: string
}

export default function Footer() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    
    console.log("Footer form submission:", data)
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsLoading(false)
    setIsSubmitted(true)
    
    setTimeout(() => {
      reset()
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <footer className="bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                AI Engineering Consulting
              </h3>
              <p className="text-gray-300 mb-6">
                Transform your business with expert AI engineering solutions. 
                From strategy to deployment, we&apos;re here to help.
              </p>
              
              {!isSubmitted ? (
                <div className="max-w-sm">
                  <p className="text-sm text-gray-300 mb-3">Stay updated with AI insights:</p>
                  <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
                    <div className="flex-1">
                      <input
                        {...register("email", getEmailValidationForReactHookForm())}
                        type="email"
                        placeholder="your@email.com"
                        className="block w-full rounded-lg border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-200 disabled:opacity-50"
                    >
                      {isLoading ? "..." : <ArrowRight className="h-4 w-4" />}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="max-w-sm">
                  <div className="flex items-center text-green-400 text-sm">
                    <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Thanks! We&apos;ll be in touch soon.
                  </div>
                </div>
              )}
            </motion.div>
          </div>
          
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="#services" className="hover:text-blue-400 transition-colors duration-200">
                    AI Application Development
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-blue-400 transition-colors duration-200">
                    LLM & GenAI Solutions
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-blue-400 transition-colors duration-200">
                    Machine Learning Integration
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-blue-400 transition-colors duration-200">
                    AI Strategy & Consulting
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
          
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-blue-400" />
                  <a 
                    href="mailto:contact@ai-consulting.com" 
                    className="hover:text-blue-400 transition-colors duration-200"
                  >
                    contact@ai-consulting.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-blue-400" />
                  <a 
                    href="tel:+1-555-0123" 
                    className="hover:text-blue-400 transition-colors duration-200"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-blue-400" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2024 AI Engineering Consulting. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}