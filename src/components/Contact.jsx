import React from "react";

const Contact = () => {
  return (
    <section id="Contact" className="px-10 py-20  text-center h-screen flex flex-col items-center justify-center ">
      <h2 className="text-6xl font-bold mb-6">Let’s Work Together</h2>
      <p className="text-gray-400 max-w-xl mx-auto mb-10">
        Ready to scale your business?
      </p>
      <button className="bg-blue-600 text-white px-10 py-3 text-lg rounded-xl shadow hover:bg-blue-700 transition">
        Contact Us
      </button>
    </section>
  );
};

export default Contact;
