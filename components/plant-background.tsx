'use client'

import { motion } from 'framer-motion'
import { Leaf, Sprout, Flower2, TreePine } from 'lucide-react'

export function PlantBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating plant elements */}
      <motion.div
        className="absolute top-20 left-10 text-primary/20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0, -5, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Leaf className="h-16 w-16" />
      </motion.div>

      <motion.div
        className="absolute top-40 right-20 text-primary/15"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -3, 0, 3, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <Sprout className="h-12 w-12" />
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-20 text-primary/25"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 8, 0, -8, 0],
          scale: [1, 1.15, 1]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <Flower2 className="h-20 w-20" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-10 text-primary/10"
        animate={{
          y: [0, -30, 0],
          rotate: [0, -10, 0, 10, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      >
        <TreePine className="h-24 w-24" />
      </motion.div>

      {/* Additional floating elements */}
      <motion.div
        className="absolute top-60 left-1/3 text-primary/15"
        animate={{
          y: [0, -18, 0],
          x: [0, 10, 0],
          rotate: [0, 4, 0, -4, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      >
        <Leaf className="h-14 w-14" />
      </motion.div>

      <motion.div
        className="absolute top-80 right-1/3 text-primary/20"
        animate={{
          y: [0, -22, 0],
          x: [0, -8, 0],
          rotate: [0, -6, 0, 6, 0]
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
      >
        <Sprout className="h-18 w-18" />
      </motion.div>

      {/* Subtle background patterns */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-primary/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-primary/8"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Liquid gradient blobs layer */}
      <div className="absolute inset-0 -z-10">
        {/* Big soft blob left */}
        <motion.div
          className="absolute w-[28rem] h-[28rem] blur-3xl opacity-[0.25] mix-blend-screen"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, hsl(var(--primary)/0.8) 0%, transparent 70%)'
          }}
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -10, 10, 0],
            scale: [1, 1.05, 0.98, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          
        />
        {/* Smaller blob right */}
        <motion.div
          className="absolute right-10 top-24 w-[22rem] h-[22rem] blur-3xl opacity-[0.18] mix-blend-screen"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, hsl(var(--primary)/0.7) 0%, transparent 70%)'
          }}
          animate={{
            x: [0, -15, 10, 0],
            y: [0, 10, -8, 0],
            scale: [1, 1.07, 0.96, 1]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />
        {/* Accent blob bottom */}
        <motion.div
          className="absolute left-1/2 bottom-10 -translate-x-1/2 w-[20rem] h-[20rem] blur-3xl opacity-[0.16] mix-blend-screen"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, hsl(var(--primary)/0.6) 0%, transparent 70%)'
          }}
          animate={{
            y: [0, 12, -6, 0],
            scale: [1, 1.04, 0.99, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />
      </div>

      {/* Center pulse ripple effect (subtle) */}
      <div className="absolute inset-0 flex items-start justify-center pt-40">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-56 h-56 rounded-full border border-primary/25"
            style={{ boxShadow: '0 0 60px 10px hsl(var(--primary)/0.12) inset' }}
            animate={{
              scale: [1, 1.35],
              opacity: [0.35, 0]
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeOut', delay: i * 0.8 }}
          />
        ))}
      </div>
    </div>
  )
}
