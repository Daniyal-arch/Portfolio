'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Map, Award, Cloud } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import Image from 'next/image'

const projects = [
  {
    title: 'GeoWise AI',
    description: 'Geospatial AI platform for remote sensing data access and analysis. Leverages natural language processing and large language models to enable intuitive querying of satellite imagery. Users can analyze environmental changes, detect deforestation patterns, monitor water bodies, track urban expansion, and assess flood impacts through simple conversational prompts. Built with LangChain for AI orchestration, FastAPI backend, Google Earth Engine for satellite data processing, and React frontend for seamless user interaction.',
    tags: ['Python', 'LangChain', 'FastAPI', 'Google Earth Engine', 'React', 'Sentinel-1/2'],
    icon: Map,
    github: 'https://github.com/Daniyal-arch/Geowise',
    gradient: 'from-blue-500 to-cyan-500',
    images: [
      {
        src: '/images/Deforestation.png',
        alt: 'Deforestation Analysis 1',
        link: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_geoai-remotesensing-satelliteimagery-activity-7403729807953342464-N5ud'
      },
      {
        src: '/images/Deforestation2.png',
        alt: 'Deforestation Analysis 2',
        link: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_geoai-remotesensing-satelliteimagery-activity-7403729807953342464-N5ud'
      },
      {
        src: '/images/Water_change.png',
        alt: 'Surface Water Change',
        link: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_geoai-environment-earthobservation-activity-7407820737220272129-aAHr'
      },
      {
        src: '/images/Urban_development.png',
        alt: 'Urban Expansion',
        link: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_geoai-urbanplanning-satelliteimagery-activity-7412870295830790144-GqYw'
      },
      {
        src: '/images/Flood_Mapping.png',
        alt: 'Flood Mapping',
        link: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_geoai-environment-earthobservation-activity-7407820737220272129-aAHr'
      },
    ],
  },
  {
    title: 'AutoMap',
    badge: '🏆 National Research Showcase Winner - 1st Place (150+ teams)',
    description: 'Award-winning autonomous geotagging device that creates asset-rich digital twins through advanced sensor fusion. Integrates Computer Vision for object detection and classification, LiDAR for precise 3D point cloud generation, GNSS for accurate positioning, and FastLIO SLAM for real-time localization and mapping. The system automatically generates asset-level datasets with millimeter precision, enabling automated infrastructure mapping, urban planning, and facilities management. Creates comprehensive digital twins with georeferenced 3D models, semantic labels, and attribute data for each detected asset.',
    tags: ['Python', 'Computer Vision', 'LiDAR', 'GNSS', 'FastLIO SLAM'],
    icon: Award,
    demo: 'https://www.linkedin.com/posts/daniyal-khan-7b80b02a6_remotesensing-geospatialai-lidar-activity-7349089788748050433-k07e',
    gradient: 'from-purple-500 to-pink-500',
    awardImage: '/images/Award.jpg',
    videos: [
      '/videos/Automap_Demo.mp4',
      '/videos/Slam_Demo.mp4'
    ],
  },
  {
    title: 'Lahore AQI Dashboard',
    description: 'Comprehensive air quality monitoring dashboard providing real-time and historical analysis of atmospheric pollutants over Lahore, Pakistan. Utilizes Sentinel-5P satellite data processed through Google Earth Engine to track concentrations of nitrogen dioxide (NO2), sulfur dioxide (SO2), carbon monoxide (CO), ozone (O3), and aerosols. Features interactive visualizations, temporal trend analysis, and spatial distribution maps. Enables environmental researchers, policymakers, and citizens to understand air pollution patterns, identify hotspots, and monitor the effectiveness of pollution control measures.',
    tags: ['Python', 'Google Earth Engine', 'Sentinel-5P', 'Data Visualization'],
    icon: Cloud,
    github: 'https://github.com/Daniyal-arch/Lahore-AQI-Dashboard',
    gradient: 'from-green-500 to-emerald-500',
  },
]

export const Projects = () => {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Real-world geospatial AI and remote sensing solutions"
      className="bg-dark-200/50"
    >
      {/* Projects Grid */}
      <div className="space-y-12">
        {projects.map((project, index) => {
          const Icon = project.icon
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover={false} className="overflow-hidden">
                <div className="flex flex-col">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient} bg-opacity-10 shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      {project.badge && (
                        <div className="inline-block bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 rounded-lg px-4 py-2 mb-3">
                          <p className="text-yellow-400 font-semibold text-sm">
                            {project.badge}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* GeoWise AI Image Gallery - 2x2 + 1 layout */}
                  {project.images && (
                    <div className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.images.map((img, imgIndex) => (
                          <a
                            key={imgIndex}
                            href={img.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group relative overflow-hidden rounded-lg border-2 border-gray-700 hover:border-primary transition-all duration-300 ${
                              imgIndex === 4 ? 'md:col-span-2' : ''
                            }`}
                          >
                            <div className="relative w-full" style={{ paddingBottom: '60%' }}>
                              <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-contain bg-dark-300 group-hover:scale-105 transition-transform duration-300"
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                              />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                              <p className="text-white text-sm font-semibold">{img.alt}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* AutoMap Videos */}
                  {project.videos && (
                    <div className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.videos.map((videoSrc, videoIndex) => (
                          <div
                            key={videoIndex}
                            className="relative overflow-hidden rounded-lg border-2 border-gray-700 hover:border-primary transition-all duration-300"
                          >
                            <video
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload="metadata"
                              className="w-full h-auto object-cover bg-dark-300"
                            >
                              <source src={videoSrc} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* AutoMap Award Image */}
                  {project.awardImage && (
                    <div className="mb-6">
                      <div className="relative w-full overflow-hidden rounded-lg border-2 border-yellow-500/50">
                        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                          <Image
                            src={project.awardImage}
                            alt="AutoMap Award"
                            fill
                            className="object-contain bg-dark-300"
                            sizes="(max-width: 768px) 100vw, 800px"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-dark-200 rounded-full text-gray-300 border border-gray-700 hover:border-primary transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-300"
                      >
                        <Github size={20} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-secondary transition-colors duration-300"
                      >
                        <ExternalLink size={20} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <p className="text-gray-400 mb-6 text-lg">
          Want to see more of my work?
        </p>
        <Button href="https://github.com/Daniyal-arch" size="lg">
          <Github className="mr-2" size={20} />
          View All Projects on GitHub
        </Button>
      </motion.div>
    </Section>
  )
}
