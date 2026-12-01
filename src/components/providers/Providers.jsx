"use client";

import { ViewTransitions } from "next-view-transitions";
import LenisScroll from "@/components/providers/LenisScroll";

/** Client-side wiring for every page: page transitions and smooth scroll (animations: PageAnimations) */
export default function Providers({ children }) {
  return (
    <ViewTransitions>
      <LenisScroll />
      {children}
    </ViewTransitions>
  );
}
