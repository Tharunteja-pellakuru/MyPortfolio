import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact({ goBack }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="w-full min-h-screen bg-[#001F3F]  font-fira text-gray-200 py-20 flex items-center justify-center">
      <div className="max-w-[600px] w-full px-6 sm:px-8">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-[#FFD97D] drop-shadow-md mb-8 text-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact Me 📩
        </motion.h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-3 rounded-md bg-[#012B55] border border-gray-600 focus:outline-none focus:border-[#FFD97D]"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-3 rounded-md bg-[#012B55] border border-gray-600 focus:outline-none focus:border-[#FFD97D]"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            className="p-3 rounded-md bg-[#012B55] border border-gray-600 focus:outline-none focus:border-[#FFD97D]"
          ></textarea>
          <motion.button
            type="submit"
            className="bg-[#FFD97D] text-[#001F3F] font-semibold py-3 px-6 rounded-full text-lg shadow-md hover:bg-yellow-400 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            Send Message
          </motion.button>
        </form>

        <button
          onClick={goBack}
          className="mt-6 text-[#FFD97D] underline hover:text-yellow-400 transition-colors"
        >
          ← Back to Freelancing
        </button>
      </div>
    </section>
  );
}
