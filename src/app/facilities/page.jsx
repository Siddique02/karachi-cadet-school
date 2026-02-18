import Image from "next/image";


const facilitiesList = [
  {
    title: "Laboratories",
    description: "State-of-the-art science labs equipped for Physics, Chemistry, and Biology experiments.",
    image: "/lab.webp",
  },
  {
    title: "Sports Grounds",
    description: "Well-maintained playgrounds for cricket, football, athletics, and other sports activities.",
    image: "/sports-ground.webp",
  },
  {
    title: "Library",
    description: "Extensive collection of books, digital resources, and a quiet reading area for students.",
    image: "/library.webp",
  },
  {
    title: "Hostel",
    description: "Comfortable hostel facilities with supervised accommodations for students from outside Karachi.",
    image: "/hostel.webp",
  },
  {
    title: "Security System",
    description: "24/7 CCTV monitoring, secured gates, and trained security personnel ensuring student safety.",
    image: "/security.webp",
  },
];



export default function FacilitiesPage() {
  return (
    <section className="bg-(--color-primary) text-(--color-accent) py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center mb-4">
          Facilities
        </h1>
        <p className="text-center text-lg mb-12 text-(--color-accent)">
          Explore the world-class facilities at Karachi Cadet School
        </p>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {facilitiesList.map((facility, index) => (
            <div
              key={index}
              className="bg-white text-(--color-primary) rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-full h-64">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  className="object-cover"
                  fill
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold mb-2">{facility.title}</h3>
                <p className="text-(--color-secondary)">{facility.description}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
