export default function WorkSection() {
  return (
    <section id="work" className="w-full min-h-screen md:min-h-fit flex flex-col justify-center overflow-hidden bg-[#947763] py-16 md:py-24">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold mb-12 md:mb-16 text-center">
          Selected Work
        </h2>

        {/* Flowing Grid Layout - Natural flow like tech stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 place-items-center">
          
          {/* pic_1 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_1.png"
              alt="Project 1"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_2 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_2.png"
              alt="Project 2"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_3 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_3.jpg"
              alt="Project 3"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_4 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_4.jpg"
              alt="Project 4"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_5 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_5.jpg"
              alt="Project 5"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_6 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_6.jpg"
              alt="Project 6"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_7 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
            <img
              src="/work_pics/pic_7.jpg"
              alt="Project 7"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* pic_8 */}
          <div className="w-full h-64 md:h-72 col-span-1 sm:col-span-1 md:col-span-1 hover:scale-105 transition duration-300 ease-in-out">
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
