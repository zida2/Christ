'use client'

import { motion } from 'framer-motion'

const socials = [
  { name: 'Behance', url: '#', icon: 'Be' },
  { name: 'Dribbble', url: '#', icon: 'Dr' },
  { name: 'Instagram', url: '#', icon: 'Ig' },
  { name: 'Twitter', url: '#', icon: 'X' },
  { name: 'LinkedIn', url: '#', icon: 'In' },
]

export default function SocialMediaBar() {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
    >
      <div className="flex flex-col space-y-4">
        {socials.map((social, index) => (
          <motion.a
            key={social.name}
            href={social.url}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2 + index * 0.1 }}
            whileHover={{ x: 5, scale: 1.1 }}
            className="group relative w-12 h-12 flex items-center justify-center glass rounded-lg cursor-pointer overflow-hidden"
          >
            {/* Background Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyber-blue to-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Icon */}
            <span className="relative z-10 text-white font-bold text-xs group-hover:text-white transition-colors duration-300">
              {social.icon}
            </span>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute left-full ml-4 px-3 py-1 bg-cyber-dark border border-cyber-blue/50 rounded-md text-white text-xs whitespace-nowrap pointer-events-none"
            >
              {social.name}
            </motion.div>
          </motion.a>
        ))}

        {/* Vertical Line */}
        <div className="w-px h-24 mx-auto bg-gradient-to-b from-cyber-blue to-transparent" />
      </div>
    </motion.div>
  )
}
