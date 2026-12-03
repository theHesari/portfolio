"use client";

import { useEffect, useState } from "react";

interface NavLinksProps {
  links: { href: string; label: string }[];
  label: string;
}

/** Desktop navigation that marks the section currently in view. */
export function NavLinks({ links, label }: NavLinksProps) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const link of links) {
      const section = document.getElementById(link.href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label={label} className="hidden md:block">
      <ul className="flex items-center gap-8 text-sm">
        {links.map((link) => {
          const isActive = active === link.href.slice(1);
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`transition-colors hover:text-accent ${
                  isActive
                    ? "font-medium text-accent underline decoration-accent decoration-2 underline-offset-8"
                    : "text-secondary"
                }`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
