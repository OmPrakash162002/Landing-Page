import React from 'react'
import { motion } from 'motion/react'
const About = () => {
  return (
     <section id="About" className="px-10 py-24  grid md:grid-cols-2 gap-14 items-center h-screen justify-center mt-15">
    <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
      <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
      <p className="text-lg text-gray-400 leading-relaxed">Growth is a creative and tech-driven agency helping startups and enterprises design, market, and scale their businesses. We bring ideas to life with clarity and innovation.</p>
    </motion.div>
    <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="w-full h-72 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-3xl shadow-xl"></motion.div>
  </section>
  )
}

export default About
