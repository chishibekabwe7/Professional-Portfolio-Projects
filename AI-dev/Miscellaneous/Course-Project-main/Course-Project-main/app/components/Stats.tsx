"use client"

import { motion } from "framer-motion"

const stats = [
  { id: 1, name: "Years of Experience", value: "10+" },
  { id: 2, name: "AI Projects Delivered", value: "50+" },
  { id: 3, name: "Enterprise Clients", value: "25+" },
  { id: 4, name: "Success Rate", value: "98%" },
]

const technologies = [
  "OpenAI",
  "TensorFlow",
  "PyTorch",
  "AWS",
  "Google Cloud",
  "Azure",
  "Kubernetes",
  "Docker",
]

export default function Stats() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Proven Track Record
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Our experience speaks for itself
          </p>
        </div>
        
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-y-3 border-l border-blue-600 pl-6"
            >
              <dt className="text-sm leading-6 text-gray-600">{stat.name}</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
        
        <div className="mx-auto mt-20 max-w-2xl lg:max-w-none">
          <h3 className="text-xl font-semibold text-center text-gray-900 mb-8">
            Technologies We Work With
          </h3>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="inline-flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-100 transition-colors duration-200"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}