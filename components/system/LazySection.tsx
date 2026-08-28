"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";

/**
 * Defers rendering of a heavy component until it enters (or is near) the viewport.
 * On server, renders the placeholder only — no JS for the wrapped component ships
 * until the IntersectionObserver fires on the client.
 *
 * This is intentionally simple: no Suspense boundary (avoids FOUC),
 * no dynamic() (avoids ssr:false restriction in server components).
 */
export function LazySection({
  factory,
  fallbackHeight = "40vh",
  rootMargin = "200px 0px",
  props,
}: {
  /** () => import("./SomeComponent").then(m => m.SomeComponent) */
  factory: () => Promise<{ default: ComponentType<any> }>;
  /** CSS min-height for the placeholder to prevent CLS */
  fallbackHeight?: string;
  /** IntersectionObserver rootMargin — how early to start loading */
  rootMargin?: string;
  /** Props to pass through to the loaded component */
  props?: Record<string, any>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [Component, setComponent] = useState<ComponentType<any> | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          factory().then((mod) => {
            setComponent(() => mod.default);
          });
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [factory, rootMargin]);

  if (Component) {
    return <Component {...props} />;
  }

  return (
    <div
      ref={ref}
      style={{ minHeight: fallbackHeight }}
      aria-hidden
    />
  );
}

/**
 * Same as LazySection but accepts a named export.
 * Usage: <LazySectionNamed factory={() => import("./Foo")} exportName="Foo" />
 */
export function LazySectionNamed<T extends string>({
  factory,
  exportName,
  fallbackHeight = "40vh",
  rootMargin = "200px 0px",
  props,
}: {
  factory: () => Promise<Record<string, ComponentType<any>>>;
  exportName: T;
  fallbackHeight?: string;
  rootMargin?: string;
  props?: Record<string, any>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [Component, setComponent] = useState<ComponentType<any> | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          factory().then((mod) => {
            setComponent(() => mod[exportName]);
          });
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [factory, exportName, rootMargin]);

  if (Component) {
    return <Component {...props} />;
  }

  return (
    <div
      ref={ref}
      style={{ minHeight: fallbackHeight }}
      aria-hidden
    />
  );
}
