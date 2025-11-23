import React from 'react'
import { motion } from "framer-motion";
const Hero = () => {
  return (
    <section className="px-10 py-20 mt-15 grid md:grid-cols-2 gap-20 sm:gap-20 md:gap-12 items-center ">
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6"
    >
      <h2 className="text-5xl font-extrabold leading-tight">
        Where Creativity Meets Scalable {" "}
        <span className="text-blue-600">Growth</span>
      </h2>
      <p className="text-lg text-gray-400">We help companies scale...</p>
      <button className="bg-blue-600 text-white px-7 py-3 rounded-full text-lg shadow-lg hover:bg-blue-700 transition">
        Explore Solutions
      </button>
    </motion.div>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="flex justify-center"
    >
     <motion.div
    animate={{ rotate: 360 }}
    transition={{
      repeat: Infinity,
      repeatType: "loop",
      duration: 70, // slow rotate (increase value to slow more)
      ease: "linear",
    }}
    className="w-80 h-80 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl"
  />
    </motion.div>
  </section>
  )
}

export default Hero
