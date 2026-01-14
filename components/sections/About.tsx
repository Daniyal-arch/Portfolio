'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Globe, Code2, Layers, Container } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

const skills = [
  {
    icon: Brain,
    category: 'AI & Computer Vision',
    items: ['Machine Learning', 'Computer Vision', 'Deep Learning', 'LangChain', 'LangGraph', 'RAG', 'Vector Databases', 'LLMs', 'Foundational Model Training', 'MCP', 'n8n Automation', 'Geospatial AI', 'PostgreSQL', 'MongoDB', 'Vector Datastores'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    category: 'GIS & Remote Sensing',
    items: ['ArcGIS Pro', 'QGIS', 'Agisoft Metashape', 'ENVI', 'Google Earth Engine', 'GIS Web Development'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Code2,
    category: 'Full Stack Development',
    items: ['Python', 'React', 'Next.js', 'FastAPI', 'Flask', 'GIS Development', 'PostgreSQL', 'MongoDB'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Container,
    category: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'Virtual Machines', 'Firebase', 'Google Cloud Platform', 'Frontend Deployment', 'Backend Deployment'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Layers,
    category: 'Specialized',
    items: ['LiDAR Processing', 'AI Automation', 'Geospatial AI'],
    color: 'from-orange-500 to-red-500',
  },
]

export const About = () => {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Geospatial AI specialist combining remote sensing with machine learning"
    >
      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {skills.map((skill, index) => {
          const Icon = skill.icon
          return (
            <Card key={skill.category} delay={index * 0.1}>
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-10`}
                >
                  <Icon className={`w-6 h-6 text-white`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-white">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="text-sm px-3 py-1 bg-dark-200 rounded-full text-gray-300 hover:bg-dark-100 transition-colors duration-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
