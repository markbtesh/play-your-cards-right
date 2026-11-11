"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Arrow, Suit } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    ["Explore cards", "/cards/"],
    ["Compare", "/compare/"],
    ["Learn", "/learn/"],
    ["The journal", "/journal/"],
  ];
  return (
    <header className={pathname === "/" ? "header header-overlay" : "header"}>
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Play Your Cards Right home"
          onClick={() => setOpen(false)}
        >
          <Suit />
          <span>
            play your
            <br />
            <strong>cards right.</strong>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={open ? "nav open" : "nav"}
        >
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={pathname.startsWith(url) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/about/"
            className="mobile-about"
            onClick={() => setOpen(false)}
          >
            Our approach
          </Link>
        </nav>
        <Link href="/about/" className="header-about">
          Our approach <Arrow diagonal />
        </Link>
      </div>
    </header>
  );
}
