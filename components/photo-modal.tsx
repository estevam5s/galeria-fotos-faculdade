"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/lib/album-data";

interface PhotoModalProps {
  photo: Photo | null;
  photos: Photo[];
  onClose: () => void;
  onNavigate: (photo: Photo) => void;
}

export function PhotoModal({
  photo,
  photos,
  onClose,
  onNavigate,
}: PhotoModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const currentIndex = photo ? photos.findIndex((p) => p.id === photo.id) : -1;
  const prevPhoto = currentIndex > 0 ? photos[currentIndex - 1] : null;
  const nextPhoto =
    currentIndex < photos.length - 1 ? photos[currentIndex + 1] : null;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prevPhoto) onNavigate(prevPhoto);
      if (e.key === "ArrowRight" && nextPhoto) onNavigate(nextPhoto);
    },
    [onClose, onNavigate, prevPhoto, nextPhoto],
  );

  useEffect(() => {
    if (photo) {
      setIsVisible(true);
      setIsImageLoaded(false);
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      setIsVisible(false);
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [photo, handleKeyDown]);

  if (!photo) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-500 ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      {/* Backdrop */}
      <button
        onClick={onClose}
        className="absolute inset-0 bg-background/95 backdrop-blur-md cursor-default w-full h-full border-none"
        type="button"
        aria-label="Close modal"
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 rounded-full bg-secondary/80 text-foreground hover:bg-secondary transition-colors"
        aria-label="Fechar"
        type="button"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation buttons */}
      {prevPhoto && (
        <button
          onClick={() => onNavigate(prevPhoto)}
          className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-secondary/80 text-foreground hover:bg-secondary transition-colors"
          aria-label="Foto anterior"
          type="button"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {nextPhoto && (
        <button
          onClick={() => onNavigate(nextPhoto)}
          className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-secondary/80 text-foreground hover:bg-secondary transition-colors"
          aria-label="Próxima foto"
          type="button"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Content */}
      <div
        className={`relative z-10 w-full max-w-6xl mx-4 md:mx-8 flex flex-col lg:flex-row items-center gap-8 transition-all duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        {/* Image */}
        <div className="relative w-full lg:w-2/3 aspect-[4/3] rounded-2xl overflow-hidden bg-secondary shadow-2xl">
          <Image
            src={photo.src || "/placeholder.svg"}
            alt={photo.title}
            fill
            className={`object-cover transition-all duration-700 ${isImageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
            onLoad={() => setIsImageLoaded(true)}
            sizes="(max-width: 1024px) 100vw, 66vw"
            priority
          />

          {/* Loading shimmer */}
          {!isImageLoaded && (
            <div className="absolute inset-0 bg-secondary animate-pulse" />
          )}
        </div>

        {/* Info */}
        <div className="w-full lg:w-1/3 text-center lg:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {photo.date}
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            {photo.title}
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed">
            {photo.description}
          </p>

          {/* Progress indicator */}
          <div className="mt-8 flex items-center justify-center lg:justify-start gap-2">
            {photos.map((p, i) => (
              <button
                key={p.id}
                onClick={() => onNavigate(p)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${p.id === photo.id ? "w-8 bg-primary" : "bg-muted hover:bg-muted-foreground"}`}
                aria-label={`Ir para foto ${i + 1}`}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
