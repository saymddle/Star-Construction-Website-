import Link from "next/link";

import Container from "@/components/Container";

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "Philosophy" },
  { href: "#featured-work", label: "Work" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#process", label: "Method" },
  { href: "#testimonials", label: "Proof" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-borderSubtle bg-background/95 backdrop-blur-sm">
      <Container>
        <div className="flex min-h-[88px] flex-col justify-center gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <Link
            href="#hero"
            className="inline-flex min-h-[44px] items-center font-heading text-lg font-bold uppercase tracking-[0.18em] text-textPrimary focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Star Construction
          </Link>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-xs font-bold uppercase tracking-[0.18em] text-textSecondary transition-colors duration-200 ease-editorial hover:text-textPrimary focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    title={item.label}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
