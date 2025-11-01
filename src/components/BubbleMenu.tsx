"use client";
import React, { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./BubbleMenu.css";

type MenuItem = {
  label: string;
  href: string;
  ariaLabel?: string;
  rotation?: number;
  hoverStyles?: { bgColor?: string; textColor?: string };
};

export type BubbleMenuProps = {
  logo?: ReactNode | string;
  items?: MenuItem[];
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
};

const DEFAULT_ITEMS: MenuItem[] = [
  { label: "Home", href: "#home", ariaLabel: "Home", rotation: -8, hoverStyles: { bgColor: "#3b82f6", textColor: "#fff" } },
  { label: "About", href: "#about", ariaLabel: "About", rotation: 8, hoverStyles: { bgColor: "#10b981", textColor: "#fff" } },
  { label: "Projects", href: "#projects", ariaLabel: "Projects", rotation: -8, hoverStyles: { bgColor: "#f59e0b", textColor: "#fff" } },
  { label: "Contact", href: "#contact", ariaLabel: "Contact", rotation: 8, hoverStyles: { bgColor: "#8b5cf6", textColor: "#fff" } }
];

export default function BubbleMenu({
  logo = <span style={{ fontWeight: 700, letterSpacing: "0.6px" }}>ASG</span>,
  items,
  menuAriaLabel = "Toggle navigation",
  menuBg = "rgba(255,255,255,0.07)",
  menuContentColor = "#ffffff",
  useFixedPosition = true,
  animationEase = "elastic.out(1, 0.7)",
  animationDuration = 0.7,
  staggerDelay = 0.12
}: BubbleMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const bubblesRef = useRef<HTMLAnchorElement[]>([]);
  const labelRefs = useRef<HTMLSpanElement[]>([]);
  const containerRef = useRef<HTMLElement | null>(null);

  const menuItems = items && items.length ? items : DEFAULT_ITEMS;
  const containerClassName = ["bubble-menu", useFixedPosition ? "fixed" : "absolute"].join(" ");

  const handleToggle = () => {
    const next = !isMenuOpen;
    if (next) setShowOverlay(true);
    setIsMenuOpen(next);
  };

  // close on outside click
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!isMenuOpen) return;
      const overlay = overlayRef.current;
      const container = containerRef.current;
      const target = e.target as Node;
      if (overlay && !overlay.contains(target) && container && !container.contains(target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [isMenuOpen]);

  // animation open/close using GSAP — pop + float + stagger
  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);
    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.set(overlay, { display: "flex" });
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.set(bubbles, { scale: 0, transformOrigin: "50% 50%", y: 0, rotation: 0 });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.04, 0.04);
        const tl = gsap.timeline({ delay });
        // pop in + slight float + random tiny rotation
        tl.to(bubble, {
          scale: 1,
          duration: animationDuration,
          ease: animationEase,
          y: gsap.utils.random(-6, 6),
          rotation: gsap.utils.random(-6, 6)
        });
        tl.to(labels[i], { y: 0, autoAlpha: 1, duration: animationDuration * 0.9, ease: "power3.out" }, `-=${animationDuration * 0.8}`);
      });
    } else if (showOverlay) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.to(labels, { y: 24, autoAlpha: 0, duration: 0.18, ease: "power3.in" });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.22,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          setShowOverlay(false);
        }
      });
    }
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  // keep rotation set on resize
  useEffect(() => {
    const onResize = () => {
      if (!isMenuOpen) return;
      const isDesktop = window.innerWidth >= 900;
      const bubbles = bubblesRef.current.filter(Boolean);
      bubbles.forEach((bubble, i) => {
        const item = menuItems[i];
        if (bubble && item) {
          const rotation = isDesktop ? (item.rotation ?? 0) : 0;
          gsap.set(bubble, { rotation });
        }
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isMenuOpen, menuItems]);

  // keyboard accessibility close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <>
      <nav ref={containerRef} className={containerClassName} style={{}} aria-label="Main navigation">
        <div className="bubble logo-bubble" aria-label="Logo" style={{ background: menuBg }}>
          <span className="logo-content" style={{ color: menuContentColor }}>{logo}</span>
        </div>

        <button
          type="button"
          className={`bubble toggle-bubble menu-btn ${isMenuOpen ? "open" : ""}`}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-pressed={isMenuOpen}
          style={{ background: menuBg, color: menuContentColor } as CSSProperties}
        >
          {/* hamburger / pill */}
          <span className="menu-line" style={{ background: menuContentColor }} />
          <span className="menu-line short" style={{ background: menuContentColor }} />
        </button>
      </nav>

      {/* overlay items (absolute/fixed) */}
      {showOverlay && (
        <div ref={overlayRef} className={`bubble-menu-items ${useFixedPosition ? "fixed" : "absolute"}`} aria-hidden={!isMenuOpen}>
          <ul className="pill-list" role="menu" aria-label="Menu links">
            {menuItems.map((item, idx) => (
              <li key={idx} role="none" className="pill-col">
                <a
                  role="menuitem"
                  href={item.href}
                  aria-label={item.ariaLabel || item.label}
                  className="pill-link"
                  style={
                    {
                      "--item-rot": `${item.rotation ?? 0}deg`,
                      "--pill-bg": menuBg,
                      "--pill-color": menuContentColor,
                      "--hover-bg": item.hoverStyles?.bgColor || "#f3f4f6",
                      "--hover-color": item.hoverStyles?.textColor || menuContentColor
                    } as CSSProperties
                  }
                  ref={(el) => {
                    if (el) bubblesRef.current[idx] = el;
                  }}
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                >
                  <span className="pill-label" ref={(el) => (el ? (labelRefs.current[idx] = el) : null)}>
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
