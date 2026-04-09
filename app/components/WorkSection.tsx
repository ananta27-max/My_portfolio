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
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 flex flex-col h-full">
        
        {/* Title */}
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-6">
          Selected Work
        </h2>

        {/* GRID CONTAINER */}
        <div
          className="
            grid grid-cols-2 
            gap-3 
            flex-1
          "
        >
          
          {/* BOX 1 */}
          <div className="h-full"> {/* inherits grid height */}
            <img
              src="/work_pics/RealWork-1.png"
              alt="Project 1"
              className="
                w-full 
                h-full              /* ✅ IMAGE FILLS BOX */
                object-cover 
                rounded-xl
              "
            />
          </div>

          {/* BOX 2 */}
          <div className="h-full">
            <img
              src="/work_pics/RealWork-2.png"
              alt="Project 2"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* BOX 3 */}
          <div className="h-full">
            <img
              src="/work_pics/RealWork-3.png"
              alt="Project 3"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* BOX 4 */}
          <div className="h-full">
            <img
              src="/work_pics/RealWork-4.png"
              alt="Project 4"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}