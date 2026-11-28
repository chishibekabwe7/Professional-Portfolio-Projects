"use client"

import { motion } from "framer-motion"
import { Bot, Cpu, Database, Lightbulb } from "lucide-react"

const services = [
  {
    title: "AI Application Development",
    description: "Custom AI applications built from the ground up, including machine learning models, natural language processing, and computer vision solutions.",
    icon: Bot,
    features: ["End-to-end development", "Scalable architecture", "Production-ready deployment"]
  },
  {
    title: "LLM & GenAI Solutions",
    description: "Large language model integration, fine-tuning, and custom generative AI solutions for your specific use cases.",
    icon: Cpu,
    features: ["Custom model fine-tuning", "RAG implementations", "Multi-modal AI systems"]
  },
  {
    title: "Machine Learning Integration",
    description: "Seamlessly integrate ML capabilities into your existing systems with robust APIs and efficient data pipelines.",
    icon: Database,
    features: ["API development", "Real-time inference", "Model optimization"]
  },
  {
    title: "AI Strategy & Consulting",
    description: "Strategic guidance on AI adoption, technology selection, and implementation roadmaps tailored to your business goals.",
    icon: Lightbulb,
    features: ["Technology assessment", "Implementation planning", "ROI optimization"]
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Our Services</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Comprehensive AI Engineering Solutions
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            From initial strategy to production deployment, we provide end-to-end AI engineering services.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-gray-700">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}