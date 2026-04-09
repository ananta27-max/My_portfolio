const experiences = [
  {
    id: 1,
    title: "Kutch RSP – Measured Drawings & Vernacular Study ",
    dateRange: "Jan 2024 – Feb 2024",
    description: [
      "Conducted measured drawings of traditional Kutch architecture, capturing spatial and construction details.",
      "Explored climate-responsive design strategies embedded in vernacular planning.",
      "Studied local materials and construction techniques rooted in regional context.",
      "Documented culturally driven spatial organization and everyday living patterns."
    ],
    image: "/exp-pics/kutch.png",
    imageOnLeft: true,
  },
  {
    id: 2,
    title: "Auroville RSP – Earth & Bamboo Construction",
    dateRange: "Dec 2024 – Jan 2025",
    description: [
      "Gained hands-on experience in mud construction, including brick arch techniques.",
      "Explored bamboo as a sustainable and versatile building material.",
      "Studied South Indian and French colonial architecture in Pondicherry.",
      "Understood material-driven design through practical, on-site learning."
    ],
    image: "/exp-pics/Auro.png",
    imageOnLeft: false,
  },
  {
    id: 3,
    title: "Ahmedabad Stepwell RSP – Adaptive Design Intervention",
    dateRange: "Jun 2025 – Jul 2025",
    description: [
      "Documented and analyzed Jethabhai ni Vav through spatial study.",
      "Proposed an adaptive reuse intervention for a public waiting space.",
      "Integrated AI-assisted tools in the design development process.",
      "Reimagined the stepwell as an active, socially engaging space."
    ],
    image: "/exp-pics/stepwell.png",
    imageOnLeft: true,
  },
  {
    id: 4,
    title: "Jaspur Village RSP – Community Design & Execution",
    dateRange: "Dec 2025 – Jan 2026",
    description: ["Conducted on-site research and hands-on training in mud and bamboo construction.",
                  "Designed and built a play area and seating space for a local school.",
                  "Applied low-cost, sustainable materials in real-world construction.",
                  "Emphasized participatory, community-driven design and execution."
                ],
    image: "/exp-pics/jaspur.png",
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
                <h3 className="text-xl font-bold text-white mb-2 text-left">
                  {exp.title}
                </h3>
                <div className="flex items-center gap-2 mt-2 mb-4 text-white/70 text-sm md:text-base tracking-wide">
                  <span>📅</span>
                  <span>{exp.dateRange}</span>
                </div>
                {Array.isArray(exp.description) ? (
                  <ul className="mt-4 space-y-3 text-left text-white/90 text-[15px] md:text-base font-medium leading-relaxed list-disc pl-5 marker:text-white/70">
                    {exp.description.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-white/80 text-base">{exp.description}</p>
                )}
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
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-white mb-3">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 mb-4 text-white/70 text-sm md:text-base tracking-wide">
                        <span>📅</span>
                        <span>{exp.dateRange}</span>
                      </div>
                      {Array.isArray(exp.description) ? (
                        <ul className="mt-4 space-y-3 text-left text-white/90 text-[15px] md:text-base font-medium leading-relaxed list-disc pl-5 marker:text-white/70">
                          {exp.description.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-white/80 text-lg">{exp.description}</p>
                      )}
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
                      <h3 className="text-2xl font-bold text-white mb-3 text-left">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 mb-4 text-white/70 text-sm md:text-base tracking-wide">
                        <span>📅</span>
                        <span>{exp.dateRange}</span>
                      </div>
                      {Array.isArray(exp.description) ? (
                        <ul className="mt-4 space-y-3 text-left text-white/90 text-[15px] md:text-base font-medium leading-relaxed list-disc pl-5 marker:text-white/70">
                          {exp.description.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-white/80 text-lg">{exp.description}</p>
                      )}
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
