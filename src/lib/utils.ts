import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Mouse-follow spotlight without React re-renders: writes the pointer position
 * to --mx / --my CSS variables on the element. Use with a child whose background
 * is `radial-gradient(… at var(--mx) var(--my), …)`.
 */
export function trackPointer(e: { currentTarget: HTMLElement; clientX: number; clientY: number }) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

/** Is this nav link the page being viewed (or, for a section like /services, one of its pages)? */
export function isNavActive(pathname: string | null, href: string, childHrefs: string[] = []): boolean {
  if (!pathname || !href.startsWith('/')) return false;
  const clean = (p: string) => (p.split(/[?#]/)[0].replace(/\/+$/, '') || '/');
  const here = clean(pathname);
  const target = clean(href);
  if (target === '/') return here === '/';
  if (here === target || here.startsWith(`${target}/`)) return true;
  return childHrefs.some((c) => c.startsWith('/') && clean(c) === here);
}
