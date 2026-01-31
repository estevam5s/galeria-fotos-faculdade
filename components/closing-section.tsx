"use client";

import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";

export function ClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/50 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-8">
            <Heart className="w-8 h-8 text-primary" />
          </div>
        </div>

        <h2
          className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Uma Jornada que
          <br />
          <span className="text-primary">Marcou Nossas Vidas</span>
        </h2>

        <p
          className={`text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 text-pretty leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Cada momento vivido, cada amizade construída, cada desafio superado
          nos transformou. Essas memórias são o tesouro que levamos conosco para
          sempre.
        </p>

        <div
          className={`transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="font-serif text-2xl md:text-3xl text-foreground italic">
            {'"'}O futuro pertence àqueles que acreditam na beleza de seus
            sonhos.{'"'}
          </p>
          <p className="text-muted-foreground mt-4">— Eleanor Roosevelt</p>
        </div>

        <div
          className={`mt-16 flex items-center justify-center gap-4 transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="w-16 h-px bg-primary/50" />
          <span className="text-primary font-serif text-xl">Turma 2023</span>
          <div className="w-16 h-px bg-primary/50" />
        </div>
      </div>
    </section>
  );
}
