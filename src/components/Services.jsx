import React from "react";
import { motion } from "motion/react";
const Services = () => {
  const servicesInfo = [
    {
      title: "Brand Strategy",
      desc: "Build a powerful and memorable brand identity.",
    },
    {
      title: "Digital Marketing",
      desc: "Reach the right audience & grow your presence.",
    },
    {
      title: "Product Development",
      desc: "Modern solutions tailored for your business.",
    },
  ];
  return (
    <section id="Services" className="px-10 py-20 h-screen">
      <h2 className="text-4xl font-bold text-center mb-14">Our Services</h2>
      <div className="relative flex flex-col md:gap-15 gap-10 justify-between items-center ">
        <div className="absolute sm:left-1/2 left-15 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-purple-700 h-140"></div>
        {servicesInfo.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={` flex flex-col justify-around rounded-2xl align-center md:w-140 w-85 md:h-full h-100  bg-gray-800 p-5 gap-5 border border-white  mb-10 ml-6 hover:scale-105 duration-300 transform transition-transform   ${
              index % 2 === 0 ? "md:ml-50 md:mr-auto " : "md:ml-auto md:mr-50 "
            } relative`}
          >
            <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
            <p className="text-white/80">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
