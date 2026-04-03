const experiences = [
  {
    id: 1,
    title: "Experience 1",
    description: "it was great to be here with team",
    image: "/demo_pic.jpg",
    imageOnLeft: true,
  },
  {
    id: 2,
    title: "Experience 2",
    description: "it was great to be here with team",
    image: "/demo_pic.jpg",
    imageOnLeft: false,
  },
  {
    id: 3,
    title: "Experience 3",
    description: "it was great to be here with team",
    image: "/demo_pic.jpg",
    imageOnLeft: true,
  },
  {
    id: 4,
    title: "Experience 4",
    description: "it was great to be here with team",
    image: "/demo_pic.jpg",
    imageOnLeft: false,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-24 bg-[#947763]">
      {/* Heading — outside the timeline wrapper */}
      <h2 className="text-white text-4xl md:text-5xl font-semibold mb-20 text-center">
        Experience
      </h2>

      {/* Timeline wrapper — relative so line + dots position from here */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative space-y-24">
          {/* Single continuous vertical line spanning all items */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white -translate-x-1/2 z-0" />

          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex items-center justify-between relative"
            >
              {/* Center Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full z-10" />

              {/* Left Side */}
              <div className="w-[45%]">
                {exp.imageOnLeft ? (
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full max-w-[400px] h-[280px] object-cover rounded-xl ml-auto"
                  />
                ) : (
                  <div className="text-right">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {exp.title}
                    </h3>
                    <p className="text-white/80 text-lg">{exp.description}</p>
                  </div>
                )}
              </div>

              {/* Right Side */}
              <div className="w-[45%]">
                {!exp.imageOnLeft ? (
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full max-w-[400px] h-[280px] object-cover rounded-xl"
                  />
                ) : (
                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {exp.title}
                    </h3>
                    <p className="text-white/80 text-lg">{exp.description}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
