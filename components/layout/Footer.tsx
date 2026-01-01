"use client";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row
                      items-center justify-between gap-6 text-sm text-gray-400">
        {/* Left */}
        <span>
          © {new Date().getFullYear()} CSTC · South Asian University
        </span>

        {/* Center */}
        <span className="text-center">
          Built with ❤️ by the CSTC Tech Team(other clubs fuck off🖕🏿)
        </span>

        {/* Right */}
        <div className="flex items-center gap-4">
          <a data-cursor="link" href="#" className="hover:text-cyan-400">
            Instagram
          </a>
          <a data-cursor="link" href="#" className="hover:text-cyan-400">
            LinkedIn
          </a>
          <a data-cursor="link" href="#" className="hover:text-cyan-400">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}