export default function WorkSection() {
  return (
    <section id="work" className="w-full min-h-screen md:h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#5f4b3f] via-[#7a6252] to-[#947763] py-12 md:py-16">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 h-full flex flex-col">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 md:mb-6">
          Selected Work
        </h2>

        {/* 2-column grid across all screen sizes */}
        <div className="grid grid-cols-2 gap-2 flex-1 min-h-0 auto-rows-[160px] sm:auto-rows-[220px] md:auto-rows-[260px]">
          
          {/* pic_1 */}
          <div className="col-span-1">
            <img
              src="/work_pics/pic_1.png"
              alt="Project 1"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_2 */}
          <div className="col-span-1">
            <img
              src="/work_pics/pic_2.png"
              alt="Project 2"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_3 */}
          <div className="col-span-1">
            <img
              src="/work_pics/pic_3.jpg"
              alt="Project 3"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_4 */}
          <div className="col-span-1">
            <img
              src="/work_pics/pic_4.jpg"
              alt="Project 4"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>


        </div>
      </div>
    </section>
  );
}
