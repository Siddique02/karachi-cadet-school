"use client";

import { useState } from "react";

const contactMethods = [
  {
    type: "Email",
    value: "palwasha.punjani@outlook.com",
    href: "mailto:palwasha.punjani@outlook.com",
  },
  {
    type: "Phone",
    value: "+92 21 34525997",
    href: "tel:+922134525997",
  },
  {
    type: "Facebook",
    value: "Karachi Cadet School",
    href: "https://www.facebook.com/KarachiCadetSchool",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form submission logic (EmailJS or backend)
    alert("Form submitted successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-(--color-primary) text-(--color-accent) py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <h1 className="text-4xl font-bold text-center mb-4 text-(--color-accent)">
          Contact Us
        </h1>
        <p className="text-center text-(--color-accent) mb-12">
          Reach out to us via any of the methods below or send a direct message.
        </p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-(--color-primary) rounded-xl p-6 text-center shadow-lg
                         hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-2">{item.type}</h3>
              <p className="text-(--color-secondary)">{item.value}</p>
            </a>
          ))}
        </div>

        {/* Google Map Embed */}
        <div className="mb-12 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.123456!2d67.0!3d24.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f3f!2sKarachi%20Cadet%20School!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        {/* Contact Form */}
        <section className="bg-white text-(--color-primary) rounded-xl p-8 shadow-inner border border-gray-200 mb-12">
          <h2 className="text-3xl font-semibold text-center mb-8">Send a Message</h2>
          <form className="max-w-xl mx-auto space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-xl font-medium mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-(--color-accent) focus:border-(--color-accent) sm:text-lg"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xl font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-(--color-accent) focus:border-(--color-accent) sm:text-lg"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xl font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Write your message"
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-(--color-accent) focus:border-(--color-accent) sm:text-lg"
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full sm:w-auto bg-(--color-primary) text-white text-xl font-bold py-4 px-10 rounded-lg hover:bg-opacity-90 transition cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </section>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/922134525997"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20.52 3.48a11.95 11.95 0 0 0-16.95 0c-4.65 4.65-4.65 12.2 0 16.85l-.77 3.08 3.17-.8a11.93 11.93 0 0 0 5.05 1.12c6.62 0 12-5.38 12-12 0-1.89-.47-3.68-1.36-5.28zM12 21a9.95 9.95 0 0 1-4.95-1.32l-.35-.2-1.9.48.5-1.85-.23-.37a9.96 9.96 0 1 1 7.93 3.26z"/>
            <path d="M16.5 13.5c-.2 0-.37-.07-.51-.21l-1.8-1.8c-.14-.14-.21-.31-.21-.51s.07-.37.21-.51l.6-.6c.14-.14.31-.21.51-.21s.37.07.51.21l.6.6c.14.14.21.31.21.51s-.07.37-.21.51l-1.8 1.8c-.14.14-.31.21-.51.21z"/>
          </svg>
        </a>
      </div>
    </section>
  );
}
