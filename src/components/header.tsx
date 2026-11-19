"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { Arrow, Suit } from "./icons";

export function Header({ cardMenu }: { cardMenu: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (menu.current && !menu.current.contains(event.target as Node))
        menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    ["Card guides", "/reviews/"],
    ["Compare", "/compare/"],
    ["Learn", "/learn/"],
    ["Blog", "/journal/"],
  ];
  return (
    <header className={pathname === "/" ? "header header-overlay" : "header"}>
      <div className="header-disclosure">
        <span>Understand credit cards, costs, and rewards.</span>{" "}
        <Link href="/methodology/">How we review cards</Link>
      </div>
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
          <details ref={menu} className="card-menu">
            <summary>
              Explore cards <span aria-hidden="true">⌄</span>
            </summary>
            <div
              className="card-menu-panel"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) {
                  if (menu.current) menu.current.open = false;
                  setOpen(false);
                }
              }}
            >
              {cardMenu}
            </div>
          </details>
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
        <Link href="/cards/" className="header-about">
          Browse cards <Arrow diagonal />
        </Link>
      </div>
    </header>
  );
}
