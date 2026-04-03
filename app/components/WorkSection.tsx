export default function WorkSection() {
  return (
    <section id="work" className="w-full h-screen flex flex-col justify-center overflow-hidden bg-[#947763] py-12 md:py-16">
      <div className="max-w-7xl w-full mx-auto px-6 h-full flex flex-col">
        <h2 className="text-white text-4xl md:text-5xl font-semibold mb-6">
          Selected Work
        </h2>

        {/* Compact 4x4 Grid - perfectly scaled to fill remaining height */}
        <div className="grid grid-cols-4 grid-rows-4 gap-2 flex-1 min-h-0">
          
          <div className="col-span-2 row-span-2 col-start-1 row-start-1">
            <img
              src="/work_pics/pic_1.png"
              alt="Project 1"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-1 row-span-1 col-start-3 row-start-1">
            <img
              src="/work_pics/pic_2.png"
              alt="Project 2"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-1 row-span-1 col-start-4 row-start-1">
            <img
              src="/work_pics/pic_3.jpg"
              alt="Project 3"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-2 row-span-1 col-start-3 row-start-2">
            <img
              src="/work_pics/pic_4.jpg"
              alt="Project 4"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-2 row-span-1 col-start-1 row-start-3">
            <img
              src="/work_pics/pic_5.jpg"
              alt="Project 5"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-1 row-span-1 col-start-1 row-start-4">
            <img
              src="/work_pics/pic_6.jpg"
              alt="Project 6"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-1 row-span-1 col-start-2 row-start-4">
            <img
              src="/work_pics/pic_7.jpg"
              alt="Project 7"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="col-span-2 row-span-2 col-start-3 row-start-3">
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
