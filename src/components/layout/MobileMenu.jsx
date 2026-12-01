"use client";

import { RiArrowRightUpLine } from "@remixicon/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Button from "@/components/ui/Button";
import NavLink from "@/components/ui/NavLink";
import SocialLinks from "@/components/ui/SocialLinks";
import { navigation, siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/format";
import { isActivePath } from "@/utils/url";

/** Full-screen menu under the header below 1280px; holds the page still while open */
export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();
  const { contact } = siteConfig;

  useEffect(() => {
    if (!open) return;

    window.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      inert={!open}
      data-lenis-prevent
      className={cn(
        "fixed inset-x-0 top-header bottom-0 z-40 overflow-y-auto bg-paper transition-[opacity,visibility,translate] duration-500 ease-out-expo xl:hidden",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
      )}
    >
      <div className="container flex min-h-full flex-col justify-between gap-stack pt-6 pb-10">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navigation.main.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <NavLink
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "h4 flex items-center justify-between py-4 transition-colors",
                      active ? "text-brand" : "text-ink hover:text-brand",
                    )}
                  >
                    {item.label}
                    <RiArrowRightUpLine size={20} aria-hidden className={active ? "text-brand" : "text-muted"} />
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col gap-5">
          <Button href={navigation.cta.href} onClick={onClose} className="w-full">
            {navigation.cta.label} — admissions {siteConfig.admissions.session}
          </Button>
          {(contact.phone || contact.email) && (
            <div className="flex flex-col gap-1 text-body">
              {contact.phone && (
                <a href={telHref(contact.phone)} className="font-medium">
                  {contact.phone}
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="text-muted">
                  {contact.email}
                </a>
              )}
            </div>
          )}
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
