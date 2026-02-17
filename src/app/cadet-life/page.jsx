"use client";

import { useState } from "react";
import Image from "next/image";

const CADET_SECTIONS = [
  {
    title: "Parade & Morning Assembly",
    desc: "Daily structured parade sessions to instill discipline, unity, and leadership among cadets.",
    img: "/assembly.webp",
  },
  {
    title: "Sports & Physical Training",
    desc: "Physical fitness programs including football, cricket, athletics, and drill training.",
    img: "/training.webp",
  },
  {
    title: "Classroom Learning",
    desc: "Modern classrooms focused on academic excellence and structured learning discipline.",
    img: "/classroom.webp",
  },
  {
    title: "Events & Ceremonies",
    desc: "Annual ceremonies, leadership events, and special cadet activities.",
    img: "/events.webp",
  },
];

const GALLERY_IMAGES = [
  "/events.webp",
  "/assembly.webp",
  "/gallery1.webp",
  "/school.webp",
  "/classroom.webp",
  "/gallery2.webp",
  "/gallery3.webp",
  "/training.webp",
];

export default function CadetLifePage() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <main className="w-full">

      {/* HEADER */}
      <section className="bg-(--color-primary) text-(--color-accent) py-28 px-6 text-center">
        <h1 className="text-5xl font-bold">Cadet Life</h1>
        <p className="mt-4 text-lg max-w-3xl mx-auto opacity-90">
          Experience the disciplined, structured, and character-building lifestyle of Karachi Cadet School.
        </p>
      </section>

      {/* CADET LIFE SECTIONS */}
      {CADET_SECTIONS.map((item, index) => (
        <section
          key={index}
          className={`${index % 2 === 0 ? "bg-white text-(--color-primary)" : "bg-(--color-primary) text-(--color-accent)"} py-20 px-6`}
        >
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

            {/* TEXT */}
            <div>
              <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
              <p className="text-lg opacity-90">{item.desc}</p>
            </div>

            {/* IMAGE */}
            <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>

          </div>
        </section>
      ))}

      {/* GALLERY */}
      <section className="bg-white py-20 px-6">
        <h2 className="text-3xl font-bold text-(--color-primary) text-center mb-10">
          Cadet Life Gallery
        </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className="relative w-full h-56 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition"
              onClick={() => setLightbox(img)}
            >
              <Image
                src={img}
                alt={`Gallery ${i + 1}`}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX PREVIEW */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-[90%] md:w-[60%] h-[80%]">
            <Image
              src={lightbox}
              alt="Preview"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

    </main>
  );
}
