"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-navy bg-void px-5 py-4 md:px-10">
      <Link href="/" className="display text-xl text-ivory" onClick={() => setOpen(false)}>
        Razzan
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
        {links.map((l) => {
          const isCurrent = active(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isCurrent ? "page" : undefined}
              className={`menu-label relative isolate flex items-center gap-2 px-5 py-2 text-sm transition-colors ${
                isCurrent ? "text-void" : "text-mute hover:text-ice"
              }`}
            >
              {isCurrent && (
                <span
                  aria-hidden
                  className="band-shape absolute inset-0 -z-10 bg-ivory"
                />
              )}
              {isCurrent && (
                <span aria-hidden className="text-[0.65rem] not-italic text-blue">
                  &#9654;
                </span>
              )}
              <span>{l.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        className="p-1 text-ivory md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <nav
          aria-label="Mobile"
          className="fixed inset-0 -z-10 flex flex-col gap-3 bg-navy px-6 pt-28 md:hidden"
        >
          {links.map((l, i) => {
            const isCurrent = active(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{ marginLeft: i * 16 }}
                aria-current={isCurrent ? "page" : undefined}
                className={`menu-label relative isolate flex items-center gap-3 py-3 pl-5 pr-8 text-3xl ${
                  isCurrent ? "text-void" : "text-ivory hover:text-ice"
                }`}
              >
                {isCurrent && (
                  <span
                    aria-hidden
                    className="band-shape absolute inset-0 -z-10 bg-ivory"
                  />
                )}
                {isCurrent && (
                  <span aria-hidden className="text-base not-italic text-blue">
                    &#9654;
                  </span>
                )}
                <span>{l.label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
