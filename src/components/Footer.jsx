import React from "react";
import { motion } from "motion/react";
const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold tracking-wide">Growth</h1>
          <p className="text-gray-400 mt-3">
            Empowering businesses with smart digital solutions and modern
            innovation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="font-semibold text-xl mb-4">Company</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white transition">About Us</li>
            <li className="hover:text-white transition">Careers</li>
            <li className="hover:text-white transition">Contact</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="font-semibold text-xl mb-4">Services</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white transition">Web Development</li>
            <li className="hover:text-white transition">AI Solutions</li>
            <li className="hover:text-white transition">Digital Marketing</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="font-semibold text-xl mb-4">Stay Updated</h2>
          <p className="text-gray-400 mb-3">Subscribe to our newsletter.</p>

          <div className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 px-4 py-2 rounded-l-lg focus:outline-none text-white"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700 transition">
              Join
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="text-center text-gray-500 mt-10 pt-6 border-t border-gray-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        © {new Date().getFullYear()} Growth — All Rights Reserved.
      </motion.div>
    </footer>
  );
};

export default Footer;
