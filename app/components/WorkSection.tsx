export default function WorkSection() {
  return (
    <section id="work" className="w-full min-h-screen md:h-screen flex flex-col justify-center overflow-hidden bg-[#947763] py-12 md:py-16">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 h-full flex flex-col">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 md:mb-6">
          Selected Work
        </h2>

        {/* Mobile: 2-column simple grid | Desktop: 4x4 asymmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-4 gap-2 flex-1 min-h-0">
          
          {/* pic_1: large on desktop */}
          <div className="col-span-2 md:row-span-2 md:col-start-1 md:row-start-1">
            <img
              src="/work_pics/pic_1.png"
              alt="Project 1"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_2 */}
          <div className="col-span-1 md:col-start-3 md:row-start-1">
            <img
              src="/work_pics/pic_2.png"
              alt="Project 2"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_3 */}
          <div className="col-span-1 md:col-start-4 md:row-start-1">
            <img
              src="/work_pics/pic_3.jpg"
              alt="Project 3"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_4 */}
          <div className="col-span-2 md:col-span-2 md:col-start-3 md:row-start-2">
            <img
              src="/work_pics/pic_4.jpg"
              alt="Project 4"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_5 */}
          <div className="col-span-2 md:col-start-1 md:row-start-3">
            <img
              src="/work_pics/pic_5.jpg"
              alt="Project 5"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_6 */}
          <div className="col-span-1 md:col-start-1 md:row-start-4">
            <img
              src="/work_pics/pic_6.jpg"
              alt="Project 6"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_7 */}
          <div className="col-span-1 md:col-start-2 md:row-start-4">
            <img
              src="/work_pics/pic_7.jpg"
              alt="Project 7"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_8: large on desktop */}
          <div className="col-span-2 md:row-span-2 md:col-start-3 md:row-start-3">
            <img
              src="/work_pics/pic_8.jpg"
              alt="Project 8"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
