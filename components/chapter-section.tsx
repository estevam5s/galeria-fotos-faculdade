"use client";

import { useEffect, useRef, useState } from "react";
import type { Chapter, Photo } from "@/lib/album-data";
import { PhotoCard } from "./photo-card";

interface ChapterSectionProps {
  chapter: Chapter;
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  index: number;
}

export function ChapterSection({
  chapter,
  photos,
  onPhotoClick,
  index,
}: ChapterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      className="py-20 md:py-32 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Chapter header */}
        <div
          className={`mb-16 ${isEven ? "text-left" : "text-right"} transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Capítulo {index + 1}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-2 mb-4">
            {chapter.title}
          </h2>
          <p className="text-xl text-muted-foreground font-light italic">
            {chapter.subtitle}
          </p>
          <p className="text-muted-foreground mt-4 max-w-2xl text-pretty leading-relaxed">
            {chapter.description}
          </p>

          {/* Decorative line */}
          <div
            className={`mt-8 h-px bg-gradient-to-r ${isEven ? "from-primary via-primary/50 to-transparent" : "from-transparent via-primary/50 to-primary"} ${isVisible ? "w-48" : "w-0"} transition-all duration-1000 delay-300`}
          />
        </div>

        {/* Photos grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {photos.map((photo, photoIndex) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={photoIndex}
              onClick={() => onPhotoClick(photo)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
