"use client";

import Image from "next/image";

const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "It's been great working with the team. They delivered high-quality results and handled complex requirements smoothly.",
    name: "Aarav Sharma",
    role: "Product Manager",
    image: "/person.png",
  },
  {
    id: 2,
    rating: 5,
    text: "Exceptional attention to detail and creative problem-solving. The final deliverable exceeded all expectations.",
    name: "Riya Patel",
    role: "Design Director",
    image: "/person.png",
  },
  {
    id: 3,
    rating: 5,
    text: "Professional, responsive, and highly skilled. A pleasure to collaborate with on this challenging project.",
    name: "Karan Mehta",
    role: "CEO",
    image: "/person.png",
  },
  {
    id: 4,
    rating: 5,
    text: "Amazing work! The team demonstrated deep expertise and commitment to delivering excellence every step of the way.",
    name: "Neha Singh",
    role: "Founder",
    image: "/person.png",
  },
  {
    id: 5,
    rating: 5,
    text: "Outstanding quality and fast turnaround. The communication was transparent and the results were phenomenal.",
    name: "Arjun Kumar",
    role: "Creative Lead",
    image: "/person.png",
  },
  {
    id: 6,
    rating: 5,
    text: "Collaborated seamlessly with the team on multiple projects. Highly recommended for any ambitious endeavor.",
    name: "Priya Verma",
    role: "Project Manager",
    image: "/person.png",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full py-24 bg-gradient-to-b from-[#947763] via-[#765e4f] to-[#544439] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
          What people say about me 
        </h1>

        {/* Grid: 3x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-black/80 rounded-2xl p-6 md:p-8 border border-white/10 shadow-lg shadow-black/30 hover:-translate-y-2 transition duration-300 ease-in-out"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-white text-lg">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                {testimonial.text}
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-semibold text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
