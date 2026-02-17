import Image from "next/image";


// Faculty data
const facultyMembers = [
  {
    name: "Muhammad Ali",
    qualification: "MSc Physics",
    experience: "12 Years Teaching Experience",
    image: "/teacher3.webp",
  },
  {
    name: "Ayesha Siddiqui",
    qualification: "MA English Literature",
    experience: "8 Years Teaching Experience",
    image: "/teacher2.webp",
  },
  {
    name: "Ahmed Raza",
    qualification: "MSc Mathematics",
    experience: "10 Years Teaching Experience",
    image: "/teacher4.webp",
  },
  {
    name: "Sara Noor",
    qualification: "B.Ed, BS Education",
    experience: "5 Years Teaching Experience",
    image: "/teacher1.webp",
  },
];


export default function FacultyPage() {
  return (
    <section className="bg-(--color-primary) text-(--color-primary) py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h1 className="text-(--color-accent) text-4xl font-bold text-center mb-4">
          Faculty & Staff
        </h1>
        <p className="text-center text-lg mb-12 text-(--color-accent)">
          Meet our experienced and dedicated teaching staff
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {facultyMembers.map((teacher, index) => (
            <div
              key={index}
              className="bg-white text-(--color-primary) rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-full h-64">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold">{teacher.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{teacher.qualification}</p>
                <p className="text-sm text-gray-500 mt-1">{teacher.experience}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
