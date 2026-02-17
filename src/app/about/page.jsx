import Image from "next/image";

export default function About() {
  return (
    <main className="bg-(--color-accent) text-(--color-primary)">

      {/* ================= School History ================= */}
      <section className="bg-(--color-primary) text-(--color-accent) py-28 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-heading mb-6">About Karachi Cadet School</h1>
        <p className="font-body text-lg leading-relaxed">
          Karachi Cadet School was established with the mission to provide high-quality
          academic education combined with strict discipline and character building.
          The school aims to prepare young cadets for leadership roles in society,
          military academies, and professional institutions.
        </p>
      </section>

      {/* ================= Vision & Mission ================= */}
      <section className=" py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-heading mb-4">Our Vision</h2>
            <p className="font-body text-lg">
              To become a leading cadet institution producing disciplined, confident,
              and academically excellent leaders of tomorrow.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-heading mb-4">Our Mission</h2>
            <p className="font-body text-lg">
              To provide structured education, instill discipline, and develop
              leadership qualities through academic excellence, physical training,
              and moral education.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Core Values ================= */}
      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-heading mb-8">Core Values</h2>

        <ul className="grid md:grid-cols-2 gap-6 text-lg font-body">
          <li>• Discipline & Integrity</li>
          <li>• Academic Excellence</li>
          <li>• Leadership & Responsibility</li>
          <li>• Respect & Ethics</li>
          <li>• Physical Fitness</li>
          <li>• Patriotism & Character Building</li>
        </ul>
      </section>

      {/* ================= Discipline Philosophy ================= */}
      <section className="py-20 px-6 text">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-3xl font-heading mb-6">Discipline Philosophy</h2>
          <p className="font-body text-lg leading-relaxed max-w-3xl">
            Discipline is the foundation of cadet training. Karachi Cadet School follows
            a structured discipline system that develops punctuality, responsibility,
            teamwork, and leadership skills. Cadets are trained to maintain high moral
            standards and respect authority and peers.
          </p>
        </div>
      </section>

      {/* ================= Principal Message ================= */}
      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-heading mb-4">Principal’s Message</h2>
          <p className="font-body text-lg leading-relaxed">
            Welcome to Karachi Cadet School. Our goal is to nurture young minds into
            disciplined, confident, and responsible individuals. We believe in a
            balanced approach combining academics, physical training, and moral
            education to prepare cadets for future challenges.
          </p>
        </div>

        <div className="flex justify-center">
          <Image
            src="/principal.jpg"
            alt="Principal Karachi Cadet School"
            width={300}
            height={400}
            className="rounded-lg shadow-lg object-cover"
          />
        </div>
      </section>

    </main>
  );
}
