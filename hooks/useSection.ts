"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * The section the address names ("#contact"), or "". Next.js follows a link to a section without any event, so call
 * `readSection` when the value is about to be shown; going back or forward is noticed here.
 */
export function useSection() {
  const [section, setSection] = useState("");
  const readSection = useCallback(() => setSection(window.location.hash), []);

  useEffect(() => {
    window.addEventListener("popstate", readSection);
    return () => window.removeEventListener("popstate", readSection);
  }, [readSection]);

  return { section, readSection };
}
