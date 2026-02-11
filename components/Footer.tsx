import Link from "next/link";

const services = [
  "Web Development",
  "Apps & Software",
  "UI/UX Designing",
  "Graphics Designing",
  "Banking Solution",
  "AI Technology",
  "AML Advisory",
  "Company Profile",
];

const importantLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Career", href: "#career" },
  { label: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white">
              <span className="text-accent-amber">i</span>novate
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              We design ideas, develop systems, and deliver transformation. Your
              trusted partner for digital growth and innovation.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="text-sm text-zinc-400 transition-colors hover:text-accent-amber"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Important Links
            </h4>
            <ul className="space-y-2">
              {importantLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-accent-amber"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>info@innovate.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Innovation Drive, Suite 100</li>
              <li>San Francisco, CA 94107</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-zinc-500 md:flex-row md:px-8">
          <p>&copy; {new Date().getFullYear()} Innovate. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-zinc-300">
              Terms of Service
            </Link>
            <Link href="#" className="transition-colors hover:text-zinc-300">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-zinc-300">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
