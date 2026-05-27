"use client";

import Link from "next/link";

import Container from "./Container";
import Button from "../ui/Button";

const navItems = [
  {
    label: "About us",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Use Cases",
    href: "/use-cases",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export default function Header() {
  return (
    <header className="py-8">
      <Container>

        <div className="flex items-center justify-between">

          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <span className="text-3xl">
              ★
            </span>

            <span className="text-2xl font-bold">
              Positivus
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">

            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-[#B9FF66] transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <Button variant="secondary">
              Request a quote
            </Button>

          </nav>

        </div>

      </Container>
    </header>
  );
}