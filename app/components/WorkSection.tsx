export default function WorkSection() {
  return (
    <section
      id="work"
      className="
        relative z-10
        w-full 
        min-h-screen
        flex flex-col 
        bg-gradient-to-b from-[#5f4b3f] via-[#7a6252] to-[#947763]
        pt-12 md:pt-16
        pb-24 md:pb-32
      "
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
        
        {/* Title */}
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 md:mb-8">
          Selected Work
        </h2>

        {/* GRID CONTAINER */}
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2
            gap-4 sm:gap-5 md:gap-6
          "
        >
          
          {/* BOX 1 */}
          <div className="relative w-full overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3]">
            <img
              src="/work_pics/RealWork-1.png"
              alt="Project 1"
              className="
                absolute inset-0
                w-full 
                h-full
                object-cover 
              "
            />
          </div>

          {/* BOX 2 */}
          <div className="relative w-full overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3]">
            <img
              src="/work_pics/RealWork-2.png"
              alt="Project 2"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* BOX 3 */}
          <div className="relative w-full overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3]">
            <img
              src="/work_pics/RealWork-3.png"
              alt="Project 3"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* BOX 4 */}
          <div className="relative w-full overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3]">
            <img
              src="/work_pics/RealWork-4.png"
              alt="Project 4"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}