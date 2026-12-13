'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
/** The new entrance is immediately usable. Legacy cinematics remain on other routes. */
export function SinInterrupciones({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>;
}
