"use client"

import { motion } from "framer-motion"
import { Brain, Rocket, Shield, Users } from "lucide-react"

const features = [
  {
    name: "Deep Expertise",
    description: "Over a decade of experience building and deploying AI systems at scale across industries.",
    icon: Brain,
  },
  {
    name: "Custom Solutions",
    description: "Tailored AI implementations that align with your specific business goals and technical requirements.",
    icon: Rocket,
  },
  {
    name: "Proven Results",
    description: "Track record of successful AI projects from POC to production, delivering measurable business value.",
    icon: Shield,
  },
  {
    name: "End-to-End Support",
    description: "Complete lifecycle support from strategy and architecture to deployment and optimization.",
    icon: Users,
  },
]

export default function ValueProps() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Why Choose Us</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Enterprise-Grade AI Engineering
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We bring together deep technical expertise and business acumen to deliver 
            AI solutions that drive real impact.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}