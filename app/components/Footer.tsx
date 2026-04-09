import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#5f4b3f] to-[#6b5847] text-gray-300 py-6 px-6 md:px-12 border-t border-white/10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        {/* LEFT: Terms & Conditions */}
        <div className="text-sm text-gray-400 hover:text-white transition">
          Terms & Conditions
        </div>

        {/* CENTER: LinkedIn Icon */}
        <div className="flex items-center justify-center">
          <a
            href="https://www.linkedin.com/in/ananta-verma-582958398/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition duration-300"
            aria-label="LinkedIn"
          >
            <Image
              src="/Linkedin.svg"
              alt="LinkedIn"
              width={32}
              height={32}
            />
          </a>
        </div>

        {/* RIGHT: Copyright */}
        <div className="text-sm text-gray-400">
          © 2026 Ananta Verma. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
