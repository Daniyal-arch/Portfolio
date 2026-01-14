'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Linkedin, Github, Send } from 'lucide-react'
import { Section } from '../ui/Section'
import { Button } from '../ui/Button'
import { Globe3D } from '../Globe3D'

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Add your form submission logic here
    const mailtoLink = `mailto:daniyalnahk@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.email}`
    window.location.href = mailtoLink
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'daniyalnahk@gmail.com',
      href: 'mailto:daniyalnahk@gmail.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@Daniyal-arch',
      href: 'https://github.com/Daniyal-arch',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Daniyal Khan',
      href: 'https://www.linkedin.com/in/daniyal-khan-7b80b02a6',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Available Worldwide',
      href: null,
    },
  ]

  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Let's build something amazing together"
      className="bg-dark-200/50"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side - Globe & Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* 3D Globe */}
          <div className="mb-8 rounded-xl overflow-hidden bg-gradient-to-br from-dark-100 to-dark-200 p-4">
            <Globe3D />
          </div>

          {/* Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="gradient-border p-4 hover:scale-105 transition-transform duration-300"
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 group"
                    >
                      <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-secondary">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-400">{info.label}</div>
                        <div className="text-white font-semibold group-hover:text-primary transition-colors">
                          {info.value}
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-secondary">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-400">{info.label}</div>
                        <div className="text-white font-semibold">{info.value}</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Right Side - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-border p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Send me a message</h3>
          <p className="text-gray-400 mb-6">
            Have a project in mind or want to collaborate? Drop me a message!
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-200 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                placeholder="John Doe"
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-200 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                placeholder="john@example.com"
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-dark-200 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <Button variant="primary" size="lg" className="w-full">
              <Send className="mr-2" size={20} />
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>

      {/* Additional CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-20 p-8 gradient-border"
      >
        <h3 className="text-3xl font-bold gradient-text mb-4">
          Ready to Start Your Project?
        </h3>
        <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
          Whether you need a full-stack application, AI-powered solution, or just want to discuss
          ideas, I'm here to help bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="https://www.linkedin.com/in/daniyal-khan-7b80b02a6/" size="lg">
            <Linkedin className="mr-2" size={20} />
            Connect on LinkedIn
          </Button>
          <Button href="https://github.com/Daniyal-arch" variant="outline" size="lg">
            <Github className="mr-2" size={20} />
            View GitHub Profile
          </Button>
        </div>
      </motion.div>
    </Section>
  )
}
