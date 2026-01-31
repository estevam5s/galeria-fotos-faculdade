"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/hero-section";
import { Navigation } from "@/components/navigation";
import { Timeline } from "@/components/timeline";
import { ChapterSection } from "@/components/chapter-section";
import { PhotoModal } from "@/components/photo-modal";
import { ClosingSection } from "@/components/closing-section";
import { chapters, photos, type Photo } from "@/lib/album-data";

export default function AlbumPage() {
  const [activeChapter, setActiveChapter] = useState("inicio");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // Track active chapter based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = chapters.map((c) => ({
        id: c.id,
        element: document.getElementById(c.id),
      }));

      for (const section of sections.reverse()) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            setActiveChapter(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToChapter = (chapterId: string) => {
    document.getElementById(chapterId)?.scrollIntoView({ behavior: "smooth" });
  };

  const getPhotosForChapter = (chapterId: string) => {
    return photos.filter((p) => p.chapter === chapterId);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation activeChapter={activeChapter} />

      <HeroSection />

      <Timeline
        activeChapter={activeChapter}
        onChapterClick={scrollToChapter}
      />

      {chapters.map((chapter, index) => (
        <ChapterSection
          key={chapter.id}
          chapter={chapter}
          photos={getPhotosForChapter(chapter.id)}
          onPhotoClick={setSelectedPhoto}
          index={index}
        />
      ))}

      <ClosingSection />

      <PhotoModal
        photo={selectedPhoto}
        photos={photos}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={setSelectedPhoto}
      />

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            Memórias de Formatura — Turma 2023
          </p>
          <p className="text-muted-foreground/60 text-xs mt-2">
            Uma celebração digital dos momentos mais preciosos
          </p>
        </div>
      </footer>
    </main>
  );
}
