import React from "react";

export type PreloadableComponent<T extends React.ComponentType<any>> = React.LazyExoticComponent<T> & {
  preload: () => Promise<{ default: T }>;
};

/**
 * Creates a lazy-loaded component with a companion .preload() method
 * that triggers the chunk network fetch proactively.
 */
export function lazyWithPreload<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
): PreloadableComponent<T> {
  const Component = React.lazy(factory);
  const Preloadable = Component as unknown as PreloadableComponent<T>;
  Preloadable.preload = factory;
  return Preloadable;
}
