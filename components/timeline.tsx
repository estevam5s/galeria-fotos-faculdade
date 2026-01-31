"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/album-data";

interface TimelineProps {
  activeChapter: string;
  onChapterClick: (chapterId: string) => void;
}

export function Timeline({ activeChapter, onChapterClick }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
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

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      id="timeline"
      className="py-20 bg-secondary/30 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Nossa História
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2">
            Linha do Tempo
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Navegue pelos capítulos da nossa jornada universitária
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div
            className={`absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 hidden md:block transition-all duration-1000 delay-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          />

          {/* Chapters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                onClick={() => onChapterClick(chapter.id)}
                className={`group relative flex flex-col items-center text-center transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                type="button"
              >
                {/* Dot */}
                <div
                  className={`relative z-10 w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                    activeChapter === chapter.id
                      ? "bg-primary border-primary scale-125"
                      : "bg-background border-muted-foreground group-hover:border-primary group-hover:scale-110"
                  }`}
                >
                  {activeChapter === chapter.id && (
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
                  )}
                </div>

                {/* Content */}
                <div className="mt-6">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    Capítulo {index + 1}
                  </span>
                  <h3
                    className={`font-serif text-xl font-semibold mt-1 transition-colors ${
                      activeChapter === chapter.id
                        ? "text-primary"
                        : "text-foreground group-hover:text-primary"
                    }`}
                  >
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-[200px] mx-auto">
                    {chapter.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
