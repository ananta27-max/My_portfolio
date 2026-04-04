"use client";

import Image from "next/image";

const skills = [
  "adobe.png",
  "ArchGIS.png",
  "autocad.svg",
  "autodesk.svg",
  "autodeskrevit.svg",
  "blender.svg",
  "ClipChamp.png",
  "enscape.png",
  "illustrator.png",
  "indesign.png",
  "photoshop.png",
  "qgis.svg",
  "render.svg",
  "rhinoceros.svg",
  "sketchup.svg",
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="w-full py-24 bg-[#947763] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-16">
          Skills & Softwares
        </h2>

        {/* Layout */}
        <div className="flex flex-col items-center gap-6">

          {/* Row 1 (10 items — unchanged) */}
          <div className="grid grid-cols-10 gap-4 md:gap-6 place-items-center">
            {skills.slice(0, 10).map((icon, index) => (
              <Image
                key={index}
                src={`/SkillIcons/${icon}`}
                alt={icon}
                width={60}
                height={60}
                className="w-12 h-12 md:w-16 md:h-16 object-contain opacity-90 hover:opacity-100 hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
              />
            ))}
          </div>

          {/* Row 2 (centered properly) */}
          <div className="flex justify-center gap-4 md:gap-6">
            {skills.slice(10).map((icon, index) => (
              <Image
                key={index}
                src={`/SkillIcons/${icon}`}
                alt={icon}
                width={60}
                height={60}
                className="w-12 h-12 md:w-16 md:h-16 object-contain opacity-90 hover:opacity-100 hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}