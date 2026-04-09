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

const marqueeSkills = [...skills, ...skills];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="w-full py-24 bg-gradient-to-b from-[#544439] via-[#6b5648] to-[#947763] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-16">
          Skills & Softwares
        </h2>

        {/* Infinite scrolling logo belt */}
        <div className="w-full overflow-hidden">
          <div className="flex items-center gap-10 md:gap-16 w-max animate-scroll hover:[animation-play-state:paused]">
            {marqueeSkills.map((icon, index) => (
              <Image
                key={`${icon}-${index}`}
                src={`/SkillIcons/${icon}`}
                alt={icon}
                width={60}
                height={60}
                className="w-12 h-12 md:w-16 md:h-16 object-contain opacity-90 hover:opacity-100 transition duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}