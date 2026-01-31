"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/album-data";

interface PhotoCardProps {
  photo: Photo;
  index: number;
  onClick: () => void;
}

export function PhotoCard({ photo, index, onClick }: PhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="photo-card group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer bg-secondary text-left w-full"
      style={{ animationDelay: `${index * 100}ms` }}
      type="button"
    >
      {/* Image */}
      <Image
        src={photo.src || "/placeholder.svg"}
        alt={photo.title}
        fill
        className={`object-cover transition-all duration-700 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"} ${isHovered ? "scale-110" : "scale-100"}`}
        onLoad={() => setIsLoaded(true)}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-60"}`}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <div
          className={`transform transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <span className="text-primary-foreground/80 text-xs font-medium uppercase tracking-wider">
            {photo.date}
          </span>
        </div>

        <h3
          className={`text-primary-foreground font-serif text-xl font-semibold mt-1 transform transition-all duration-500 ${isHovered ? "translate-y-0" : "translate-y-2"}`}
        >
          {photo.title}
        </h3>

        <p
          className={`text-primary-foreground/80 text-sm mt-2 line-clamp-2 transform transition-all duration-500 delay-75 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          {photo.description}
        </p>
      </div>

      {/* Corner accent */}
      <div
        className={`absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary transition-all duration-500 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
      />
      <div
        className={`absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary transition-all duration-500 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
      />
    </button>
  );
}
