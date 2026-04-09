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
    <section
      id="experience"
      className="relative z-10 w-full bg-[#947763] pt-24 md:pt-32 pb-16 md:pb-24"
    >
      {/* Heading */}
      <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-12 md:mb-20 text-center px-6">
        Work Experience
      </h2>

      {/* Timeline wrapper */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative space-y-16 md:space-y-24">

          {/* Vertical line — left on mobile, center on desktop */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white -translate-x-1/2 z-0" />

          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative"
            >
              {/* Dot — left on mobile, center on desktop */}
              <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 bg-white rounded-full z-10" />

              {/* Mobile Layout: stacked (image + text below the dot) */}
              <div className="md:hidden pl-10">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-[200px] sm:h-[240px] object-cover rounded-xl mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2">
                  {exp.title}
                </h3>
                <p className="text-white/80 text-base">{exp.description}</p>
              </div>

              {/* Desktop Layout: alternating left/right */}
              <div className="hidden md:flex items-center justify-between">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
