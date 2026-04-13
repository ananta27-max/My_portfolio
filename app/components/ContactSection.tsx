"use client";

import Image from "next/image";
import { useState } from "react";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    console.log("MANUAL SUBMIT ✅");

    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("API RESPONSE:", res);

      if (!res.ok) throw new Error("Failed");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setStatus("success");
    } catch (error) {
      console.error("Error ❌:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-24 bg-gradient-to-b from-[#544439] via-[#7a6252] to-[#947763] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Get In Touch - Let&apos;s Connect
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* FORM */}
          <div className="bg-black/80 rounded-2xl p-6 md:p-8 border border-white/10 shadow-lg shadow-black/30">
            
            {/* ❌ NO form tag to avoid browser submit */}
            <div className="space-y-4">

              {/* Name */}
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="What's your good name?"
                className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3"
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="What's your email address?"
                className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3"
              />

              {/* Message */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="How can I help you?"
                className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3"
              />

              {/* Status */}
              {status === "success" && (
                <p className="text-green-400">✅ Message sent!</p>
              )}
              {status === "error" && (
                <p className="text-red-400">❌ Something went wrong</p>
              )}

              {/* Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-white text-black py-3 rounded-lg"
              >
                {loading ? "Sending..." : "SEND MESSAGE"}
              </button>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
            <Image
              src="/ContactImg.jpg"
              alt="Contact"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}