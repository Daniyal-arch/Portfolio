'use client'

import React from 'react'

interface PlaceholderImageProps {
  text: string
  width?: number
  height?: number
  className?: string
}

export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({
  text,
  width = 800,
  height = 500,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-lg ${className}`}
      style={{ width: '100%', paddingBottom: `${(height / width) * 100}%` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f] to-[#0d1117] flex items-center justify-center">
        <div className="text-center p-4">
          <div className="text-gray-400 text-xl md:text-2xl font-semibold mb-2">
            {text}
          </div>
          <div className="text-gray-500 text-sm">
            {width} × {height}
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}
