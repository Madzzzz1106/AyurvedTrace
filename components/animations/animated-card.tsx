'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function AnimatedCard({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeInOut" }
      }}
      className={`plant-card ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function FadeIn({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SlideIn({ children, direction = 'left', delay = 0, className = '' }: AnimatedCardProps & { direction?: 'left' | 'right' | 'up' | 'down' }) {
  const variants = {
    left: { x: -60, opacity: 0, scale: 0.9 },
    right: { x: 60, opacity: 0, scale: 0.9 },
    up: { y: -60, opacity: 0, scale: 0.9 },
    down: { y: 60, opacity: 0, scale: 0.9 }
  }

  return (
    <motion.div
      initial={variants[direction]}
      animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ScaleIn({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0, rotateY: -15 }}
      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.08,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Pulse({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{ 
        scale: [1, 1.05, 1],
        boxShadow: [
          "0 0 0 0 oklch(0.4 0.15 140 / 0)",
          "0 0 0 10px oklch(0.4 0.15 140 / 0.1)",
          "0 0 0 0 oklch(0.4 0.15 140 / 0)"
        ]
      }}
      transition={{ 
        duration: 2.5, 
        repeat: Infinity, 
        delay,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// New plant-themed animations
export function LeafSway({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -5 }}
      animate={{ 
        opacity: 1, 
        rotate: [0, 2, 0, -2, 0],
        y: [0, -5, 0, 5, 0]
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        delay,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function PlantGrow({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0.3, 
        y: 50,
        rotateX: -30
      }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0,
        rotateX: 0
      }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05,
        y: -5,
        transition: { duration: 0.3 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function HerbGlow({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        boxShadow: [
          "0 0 20px oklch(0.4 0.15 140 / 0.3)",
          "0 0 40px oklch(0.5 0.2 140 / 0.5)",
          "0 0 20px oklch(0.4 0.15 140 / 0.3)"
        ],
        transition: { duration: 1.5, repeat: Infinity }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function NatureFloat({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ 
        opacity: 1, 
        y: [0, -10, 0],
        rotate: [0, 1, 0, -1, 0]
      }}
      transition={{ 
        duration: 3, 
        repeat: Infinity, 
        delay,
        ease: "easeInOut"
      }}
      whileHover={{ 
        y: -15,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Bloom({ children, delay = 0, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0.5, 
        rotate: -180,
        filter: "blur(10px)"
      }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotate: 0,
        filter: "blur(0px)"
      }}
      transition={{ 
        duration: 1, 
        delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.1,
        rotate: 5,
        transition: { duration: 0.4 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
