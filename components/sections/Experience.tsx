'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Award, Users, ExternalLink } from 'lucide-react'
import { Section } from '../ui/Section'

const experiences = [
  {
    type: 'work',
    icon: Briefcase,
    title: 'GIS Developer',
    organization: 'National Center for GIS and Space Applications (NCGSA)',
    period: '1.3 years',
    description: 'Built and deployed Python-based backend systems for geospatial data processing and analysis. Developed RESTful APIs using FastAPI for spatial data services, integrated Google Earth Engine for satellite imagery processing, and implemented database solutions for large-scale GIS applications.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    type: 'work',
    icon: Briefcase,
    title: 'AI Content Evaluator',
    organization: 'DeepLearning.AI',
    period: '0.5 years',
    description: 'Evaluated AI educational technical content for accuracy, clarity, and pedagogical effectiveness. Reviewed course materials, coding exercises, and assessments related to machine learning, deep learning, and generative AI. Provided detailed feedback to ensure high-quality learning experiences for students.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    type: 'education',
    icon: GraduationCap,
    title: 'BS Geoinformatics',
    organization: 'Institute of Space Technology, Islamabad, Pakistan',
    period: '2021 - 2025',
    description: 'Major: GIS and Remote Sensing',
    color: 'from-green-500 to-emerald-500',
  },
]

const certifications = [
  {
    title: 'Machine Learning Specialization',
    organization: 'Stanford University (Coursera, Andrew Ng)',
    date: 'February 22, 2025',
    description: 'Completed a 3-course specialization covering supervised and unsupervised learning, neural networks, decision trees, clustering, anomaly detection, recommender systems, and reinforcement learning.',
    link: 'https://coursera.org/share/7e0dde0f1246d93c97a18e063f1b3067',
    color: 'from-red-500 to-pink-500',
  },
  {
    title: 'Generative AI and LLMs: Architecture and Data Preparation',
    organization: 'IBM',
    date: 'June 20, 2025',
    description: 'Gained practical understanding of large language model (LLM) architectures, training workflows, and data preparation techniques. Covered tokenization, model fine-tuning, prompt engineering, and dataset curation.',
    link: 'https://coursera.org/share/fe7e710149c0a68ae40156eb0f0ae812',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Deep Learning with PyTorch',
    organization: 'IBM',
    date: 'June 15, 2025',
    description: 'Learned fundamentals of deep neural networks using PyTorch, including model architecture design, training, and optimization. Gained hands-on experience in CNNs, RNNs, and transfer learning for computer vision tasks.',
    link: 'https://coursera.org/share/24a564944734eaa8356897d3c3255feb',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Generative AI: Foundational Models for NLP & Language Understanding',
    organization: 'IBM',
    date: 'July 29, 2025',
    description: 'Explored foundations of Natural Language Processing (NLP) and language understanding using generative AI models. Studied transformer-based architectures, attention mechanisms, and fine-tuning techniques.',
    link: 'https://coursera.org/share/6602b53eba2a8ede0887e81d53a35996',
    color: 'from-purple-500 to-blue-500',
  },
  {
    title: 'Geospatial Techniques for Engineers',
    organization: 'L&T EduTech',
    date: 'January 8, 2025',
    description: 'Completed specialization focused on geospatial tools for engineering applications, covering surveying, GNSS navigation, LiDAR, and GIS fundamentals. Gained practical skills in QGIS, 3D mapping, and satellite data analysis.',
    link: 'https://coursera.org/share/46e9e9a50d2f6480e1f751224ed7bb11',
    color: 'from-green-500 to-teal-500',
  },
]

const volunteering = [
  {
    icon: Users,
    title: 'Data Science Society Lead',
    organization: 'Institute of Space Technology',
    period: 'June 2024 - June 2025',
    location: 'Islamabad',
    description: 'Organized and led workshops, hackathons, and mentorship sessions on data science and artificial intelligence. Guided students in applying ML/AI techniques to real-world problems and promoted innovation and technical learning.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Users,
    title: 'GIS & Remote Sensing Society Coordinator',
    organization: 'Institute of Space Technology',
    period: 'May 2024 - August 2025',
    location: 'Islamabad',
    description: 'Coordinated educational seminars, training programs, and social events to raise awareness about GIS and Remote Sensing. Built collaborative learning environment and promoted geospatial technologies in academic and community settings.',
    color: 'from-teal-500 to-green-500',
  },
]

export const Experience = () => {
  return (
    <Section
      id="experience"
      title="Experience & Education"
      subtitle="Professional journey, academic achievements, and community impact"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Work & Education Timeline */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Work & Education</h3>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

            {experiences.map((exp, index) => {
              const Icon = exp.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative mb-12 md:mb-20 ${
                    isEven ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'
                  }`}
                >
                  <div className={`md:w-1/2 ${isEven ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                    <div className="gradient-border p-6 hover:scale-105 transition-transform duration-300">
                      <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${exp.color} mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <div className="text-primary font-semibold mb-2">{exp.organization}</div>
                      <div className="text-gray-400 text-sm mb-4">{exp.period}</div>
                      {exp.description && (
                        <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="hidden md:block absolute top-8 left-1/2 transform -translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} ring-4 ring-dark-300`}
                    ></motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Professional Certifications</h3>
          <div className="grid grid-cols-1 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="gradient-border p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${cert.color} shrink-0`}>
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-white mb-1">{cert.title}</h4>
                      <div className="text-primary font-semibold mb-1">{cert.organization}</div>
                      <div className="text-gray-400 text-sm mb-3">{cert.date}</div>
                      <p className="text-gray-400 text-sm leading-relaxed mb-3">{cert.description}</p>
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors duration-300"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">View Certificate</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Volunteering */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Volunteering & Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {volunteering.map((vol, index) => {
              const Icon = vol.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="gradient-border p-6 hover:scale-105 transition-transform duration-300 h-full">
                    <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${vol.color} mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{vol.title}</h4>
                    <div className="text-primary font-semibold mb-1">{vol.organization}</div>
                    <div className="text-gray-400 text-sm mb-1">{vol.period}</div>
                    <div className="text-gray-400 text-sm mb-3">{vol.location}</div>
                    <p className="text-gray-400 text-sm leading-relaxed">{vol.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
