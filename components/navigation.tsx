"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { chapters } from "@/lib/album-data";

interface NavigationProps {
  activeChapter: string;
}

export function Navigation({ activeChapter }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-serif text-xl md:text-2xl font-bold text-foreground hover:text-primary transition-colors"
              type="button"
            >
              Memórias
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => scrollToSection(chapter.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeChapter === chapter.id
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  type="button"
                >
                  {chapter.title}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Menu"
              type="button"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-30 bg-background/95 backdrop-blur-lg md:hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              onClick={() => scrollToSection(chapter.id)}
              className={`font-serif text-2xl font-semibold transition-all duration-300 ${
                activeChapter === chapter.id
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
              style={{
                transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : "0ms",
                transform: isMobileMenuOpen
                  ? "translateY(0)"
                  : "translateY(20px)",
                opacity: isMobileMenuOpen ? 1 : 0,
              }}
              type="button"
            >
              {chapter.title}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
