"use client";
import { useState } from "react";
export function useCardSelection() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (slug: string) =>
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : current.length < 2
          ? [...current, slug]
          : current,
    );
  return { selected, toggle, clear: () => setSelected([]) };
}
