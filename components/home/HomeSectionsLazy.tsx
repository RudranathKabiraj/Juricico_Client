"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

/**
 * Lazy-loads all below-fold home page sections.
 * Uses IntersectionObserver to defer JS execution until the user scrolls near each section.
 * This dramatically reduces Total Blocking Time on mobile by keeping motion/react out of
 * the critical initial bundle.
 */

interface SectionEntry {
  key: string;
  factory: () => Promise<{ default: ComponentType<any> } | Record<string, ComponentType<any>>>;
  exportName?: string;
  fallbackHeight: string;
  rootMargin?: string;
  props?: Record<string, any>;
}

interface LazyBlockProps {
  factory: () => Promise<{ default: ComponentType<any> } | Record<string, ComponentType<any>>>;
  exportName?: string;
  fallbackHeight: string;
  rootMargin?: string;
  props?: Record<string, any>;
}

function LazyBlock({
  factory,
  exportName,
  fallbackHeight,
  rootMargin = "300px 0px",
  props,
}: LazyBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [Comp, setComp] = useState<ComponentType<any> | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          factory().then((mod) => {
            const resolved = exportName
              ? (mod as Record<string, ComponentType<any>>)[exportName]
              : (mod as { default: ComponentType<any> }).default ??
                Object.values(mod)[0];
            setComp(() => resolved);
          });
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [factory, exportName, rootMargin]);

  if (Comp) return <Comp {...props} />;

  return <div ref={ref} style={{ minHeight: fallbackHeight }} />;
}

const SECTIONS: SectionEntry[] = [
  {
    key: "intro",
    factory: () => import("@/components/home/Intro"),
    exportName: "Intro",
    fallbackHeight: "60vh",
  },
  {
    key: "locations",
    factory: () => import("@/components/home/Locations"),
    exportName: "Locations",
    fallbackHeight: "50vh",
  },
  {
    key: "practice",
    factory: () => import("@/components/home/PracticeRows"),
    exportName: "PracticeRows",
    fallbackHeight: "80vh",
  },
  {
    key: "philosophy",
    factory: () => import("@/components/home/Philosophy"),
    exportName: "Philosophy",
    fallbackHeight: "50vh",
  },
  {
    key: "architecture",
    factory: () => import("@/components/home/ArchitectureDiagram"),
    exportName: "ArchitectureDiagram",
    fallbackHeight: "60vh",
  },
  {
    key: "team",
    factory: () => import("@/components/home/TeamStrip"),
    exportName: "TeamStrip",
    fallbackHeight: "60vh",
  },
  {
    key: "testimonials",
    factory: () => import("@/components/home/Testimonials"),
    exportName: "Testimonials",
    fallbackHeight: "50vh",
  },
  {
    key: "cta",
    factory: () => import("@/components/home/CtaBanner"),
    exportName: "CtaBanner",
    fallbackHeight: "50vh",
  },
];

export function HomeSectionsLazy() {
  return (
    <>
      {SECTIONS.map(({ key, ...sectionProps }) => (
        <LazyBlock key={key} {...sectionProps} />
      ))}
    </>
  );
}
