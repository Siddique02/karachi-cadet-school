export default function Academics() {
  return (
    <main className="bg-(--color-accent) text-(--color-primary)">

      <section className="bg-(--color-primary) text-(--color-accent) py-28 px-6 text-center">
        <h1 className="text-4xl font-heading">Academics</h1>
        <p className="font-body text-lg mt-4">
          Structured academic programs designed to develop knowledge, discipline, and leadership.
        </p>
      </section>

      {/* ================= Junior Section ================= */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-heading mb-4">Junior Section</h2>
        <p className="font-body text-lg mb-4">
          The Junior Section focuses on building strong academic foundations and discipline habits in early education years.
        </p>
        <ul className="list-disc pl-6 text-lg">
          <li>Basic literacy and numeracy</li>
          <li>Character building and discipline</li>
          <li>Interactive learning methods</li>
        </ul>
      </section>

      {/* ================= Middle / Secondary Section ================= */}
      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-heading mb-4">Middle & Secondary Section</h2>
          <p className="font-body text-lg mb-4">
            The Middle and Secondary Section prepares cadets for board examinations and higher academic challenges.
          </p>
          <ul className="list-disc pl-6 text-lg">
            <li>Mathematics, Science, English, Urdu, Islamiat, Pakistan Studies</li>
            <li>Structured daily academic timetable</li>
            <li>Preparation for board and competitive exams</li>
          </ul>
        </div>
      </section>

      {/* ================= Examination System ================= */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-heading mb-4">Examination System</h2>
        <ul className="list-disc pl-6 text-lg">
          <li>Board Affiliation: Sindh / Federal / Cambridge (as applicable)</li>
          <li>Monthly tests and term examinations</li>
          <li>Continuous assessment and performance reports</li>
        </ul>
      </section>

      {/* ================= Co-Curricular Activities ================= */}
      <section className="bg-(--color-primary) text-(--color-accent) py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-heading mb-8">Co-Curricular Activities</h2>

          <div className="grid md:grid-cols-3 gap-8 text-lg font-body">
            <div className="bg-(--color-secondary) p-6 rounded-lg shadow-md cursor-pointer">
              <h3 className="text-xl font-heading mb-2">Sports</h3>
              <p>Football, Cricket, Athletics, and physical training programs.</p>
            </div>

            <div className="bg-(--color-secondary) p-6 rounded-lg shadow-md cursor-pointer">
              <h3 className="text-xl font-heading mb-2">Leadership Programs</h3>
              <p>Cadet leadership training, drills, and команд structure activities.</p>
            </div>

            <div className="bg-(--color-secondary) p-6 rounded-lg shadow-md cursor-pointer">
              <h3 className="text-xl font-heading mb-2">Clubs</h3>
              <p>Science club, debating society, and cultural activities.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
