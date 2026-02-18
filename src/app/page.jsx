"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";


const testimonials = [
  {
    comment: "My son has grown so much in confidence and discipline at Karachi Cadet School.",
    name: "Mr. Ahmed",
    rating: 5,
  },
  {
    comment: "The teachers are very supportive and my daughter loves the academic programs.",
    name: "Mrs. Khan",
    rating: 5,
  },
  {
    comment: "Excellent facilities and the cadet life really shapes character and leadership.",
    name: "Mr. Ali",
    rating: 5,
  },
  {
    comment: "A very structured and disciplined environment, highly recommend for young students.",
    name: "Mrs. Fatima",
    rating: 5,
  },
];


export default function Home() {
  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <>
      <section className="relative h-screen text-(--color-accent) flex flex-col justify-center items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="hero.webp"
            alt="hero image"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="text-5xl font-heading z-10 text-center"
          >
            Discipline and Excellence
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="mt-4 text-lg font-body">
            Karachi Cadet School – Where Discipline Meets Excellence. Nurturing young leaders with a focus on academics, character, and physical fitness.
          </motion.p>
        </div>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="flex gap-6 mt-6 z-10 px-2">
            <button className="bg-pink-600 px-6 py-3 rounded hover:bg-pink-700 transition text-white cursor-pointer font-semibold">
              Apply for Admission
            </button>
            <button className="bg-transparent border-2 border-(--color-accent) text-(--color-accent) hover:text-(--color-secondary) px-6 py-3 rounded hover:bg-(--color-accent) transition cursor-pointer font-semibold">
              Schedule a Visit
            </button>
        </motion.div>
      </section>


      <section className="bg-(--color-accent) text-(--color-secondary) py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <Image
              src="/school.webp"
              alt="Karachi Cadet School"
              width={600}
              height={400}
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>

          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl font-heading mb-4">About Us</h2>
            <p className="mb-4 font-body leading-relaxed">
              Karachi Cadet School is a disciplined and academically strong institution
              focused on building character, leadership, and excellence in every student.
            </p>
            <p className="mb-6 font-body leading-relaxed">
              Our vision is to nurture future leaders with integrity, resilience, and
              a love for learning. We are committed to providing a safe, structured, and
              inspiring environment for holistic development.
            </p>

            {/* CTA Button */}
            <div>
              <Link
                href="/about"
                className="inline-block bg-(--color-primary) text-(--color-accent) px-6 py-3 rounded hover:bg-(--color-secondary) transition cursor-pointer"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-heading text-center mb-12">
            Academic Programs Overview
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Junior Section */}
            <div className="bg-(--color-accent) text-(--color-primary) p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between">
              <h3 className="text-xl font-heading mb-3">Junior Section</h3>
              <p className="font-body mb-4">
                Foundation years focusing on character building, basic academics, and
                early leadership skills.
              </p>
              <Link
                href="/academics#junior"
                className="mt-auto inline-block bg-(--color-primary) text-(--color-accent) px-4 py-2 rounded hover:bg-(--color-secondary) transition cursor-pointer"
              >
                Learn More
              </Link>
            </div>

            {/* Secondary Section */}
            <div className="bg-(--color-accent) text-(--color-primary) p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between">
              <h3 className="text-xl font-heading mb-3">Secondary Section</h3>
              <p className="font-body mb-4">
                Advanced curriculum preparing students for academic excellence and
                leadership roles.
              </p>
              <Link
                href="/academics#secondary"
                className="mt-auto inline-block bg-(--color-primary) text-(--color-accent) px-4 py-2 rounded hover:bg-(--color-secondary) transition cursor-pointer"
              >
                Learn More
              </Link>
            </div>

            {/* O Level / Matric */}
            <div className="bg-(--color-accent) text-(--color-primary) p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between">
              <h3 className="text-xl font-heading mb-3">O Level / Matric</h3>
              <p className="font-body mb-4">
                Curriculum aligned with international standards, preparing students for
                higher studies and global opportunities.
              </p>
              <Link
                href="/academics#olevel"
                className="mt-auto inline-block bg-(--color-primary) text-(--color-accent) px-4 py-2 rounded hover:bg-(--color-secondary) transition cursor-pointer"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-(--color-accent) text-(--color-primary) py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-heading mb-8">
            Why Choose Karachi Cadet School?
          </h2>

          <ul className="space-y-4 text-left md:text-left md:space-y-6 max-w-xl mx-auto">
            <li className="flex items-start gap-3">
              <span className="text-(--color-primary) font-bold text-2xl mt-1">▸</span>
              <span className="font-body text-lg">
                Discipline & Leadership – building confident leaders with strong teamwork.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-(--color-primary) font-bold text-2xl mt-1">▸</span>
              <span className="font-body text-lg">
                Academic Excellence – providing high-quality teaching and curriculum.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-(--color-primary) font-bold text-2xl mt-1">▸</span>
              <span className="font-body text-lg">
                Character Building – fostering integrity, responsibility, and moral values.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-(--color-primary) font-bold text-2xl mt-1">▸</span>
              <span className="font-body text-lg">
                Physical Training – fitness, sports, and drills to build a strong body.
              </span>
            </li>
          </ul>
        </div>
      </section>


      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-heading mb-12">Facilities Preview</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/facilities">
              <div className="bg-(--color-accent) text-(--color-primary) rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer h-full">
                <img
                  src="/lab.webp"
                  alt="Science Labs"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-heading mb-2">Science Labs</h3>
                  <p className="font-body text-sm">
                    Well-equipped labs to provide practical learning experiences.
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/facilities">
              <div className="bg-(--color-accent) text-(--color-primary) rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer h-full">
                <img
                  src="/sports-ground.webp"
                  alt="Sports Ground"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-heading mb-2">Sports Ground</h3>
                  <p className="font-body text-sm">
                    Spacious sports grounds for football, cricket, and athletics.
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/facilities">
              <div className="bg-(--color-accent) text-(--color-primary) rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer h-full">
                <img
                  src="/library.webp"
                  alt="Library"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-heading mb-2">Library</h3>
                  <p className="font-body text-sm">
                    A well-stocked library for research, reading, and self-study.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>


      <section className="bg-(--color-accent) text-(--color-primary) py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-heading mb-12">Testimonials</h2>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="p-8 bg-(--color-primary) text-(--color-accent) rounded-lg shadow-md mx-4 md:mx-0"
              >
                <p className="font-body mb-4">"{testimonials[current].comment}"</p>
                
                <div className="flex justify-center mb-2">
                  {[...Array(testimonials[current].rating)].map((_, idx) => (
                    <span key={idx} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="font-heading font-semibold">{testimonials[current].name}</p>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="flex justify-between mt-6 max-w-xs mx-auto">
              <button
                onClick={prevTestimonial}
                className="px-4 py-2 bg-(--color-primary) text-(--color-accent) rounded hover:bg-(--color-accent) hover:text-(--color-primary) transition cursor-pointer"
              >
                Prev
              </button>
              <button
                onClick={nextTestimonial}
                className="px-4 py-2 bg-(--color-primary) text-(--color-accent) rounded hover:bg-(--color-accent) hover:text-(--color-primary) transition cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-(--color-primary) text-(--color-accent) py-24 px-6 flex flex-col items-center justify-center">
        <h2 className="text-4xl md:text-5xl font-heading mb-6 text-center">
          Enroll Your Child Today!
        </h2>
        <p className="font-body text-lg md:text-xl mb-8 text-center max-w-2xl">
          Take the first step towards discipline, leadership, and academic excellence. Join Karachi Cadet School and give your child the cadet experience they deserve.
        </p>
        <Link
          href="/admissions"
          className="bg-(--color-secondary) text-(--color-accent) px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition cursor-pointer"
        >
          Go to Admission Form
        </Link>
      </section>

    </>
  );
}
