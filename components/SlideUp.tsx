
"use client";

import React, { useEffect, useRef, ReactNode } from "react";

interface Props {
  offset?: string;
  children?: ReactNode;
  className?: string;
}

export default function SlideUp({
  children,
  offset = "0px",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Respect reduced-motion accessibility preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.remove("opacity-0");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.remove("opacity-0");
          element.classList.add("animate-slideUpCubiBezier");

          observer.unobserve(element);
        }
      },
      {
        root: null,
        rootMargin: offset,
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [offset]);

  return (
    <div
      ref={ref}
      className={`relative opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}
