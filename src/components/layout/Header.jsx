"use client";

import { RiCloseLine, RiMenu4Line } from "@remixicon/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";
import NavLink from "@/components/ui/NavLink";
import { navigation } from "@/config/site";
import useScrollDirection from "@/hooks/useScrollDirection";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/url";

/** Tucks away while scrolling down, comes back on the way up. Set to false to keep it in place. */
const HIDE_ON_SCROLL = true;

export default function Header() {
  const pathname = usePathname();
  const direction = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const hidden = HIDE_ON_SCROLL && direction === "down" && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-header border-b border-line/70 bg-paper/90 backdrop-blur-md transition-transform duration-500 ease-out-expo",
          hidden && "-translate-y-full",
        )}
      >
        <div className="container flex h-full items-center justify-between gap-6">
          <Logo onClick={closeMenu} />

          {/* Desktop: the green pill bar from the design */}
          <div className="flex items-center gap-1.5 rounded-full bg-brand p-1.5 max-xl:hidden">
            <nav aria-label="Main">
              <ul className="flex items-center">
                {navigation.main.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <NavLink
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block rounded-full px-4 py-2.5 text-[0.875rem] leading-none font-medium transition-colors duration-300",
                          active ? "bg-paper text-brand" : "text-paper/80 hover:bg-paper/10 hover:text-paper",
                        )}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <Button href={navigation.cta.href} variant="light" size="sm" className="ml-1">
              {navigation.cta.label}
            </Button>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <Button href={navigation.cta.href} size="sm" className="max-sm:hidden">
              {navigation.cta.label}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="center size-11 rounded-full bg-brand text-paper transition-colors hover:bg-brand-deep"
            >
              {menuOpen ? <RiCloseLine size={22} aria-hidden /> : <RiMenu4Line size={22} aria-hidden />}
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* A sibling, not a child: the header's backdrop-filter would trap a fixed panel inside it */}
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
