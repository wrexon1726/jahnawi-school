import {
  RiFacebookFill,
  RiGlobalLine,
  RiInstagramLine,
  RiLinkedinFill,
  RiTwitterXLine,
  RiWhatsappLine,
  RiYoutubeLine,
} from "@remixicon/react";
import DevHint from "@/components/ui/DevHint";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";
import { whatsappHref } from "@/utils/format";

const NETWORKS = {
  instagram: { label: "Instagram", Icon: RiInstagramLine },
  facebook: { label: "Facebook", Icon: RiFacebookFill },
  youtube: { label: "YouTube", Icon: RiYoutubeLine },
  x: { label: "X", Icon: RiTwitterXLine },
  linkedin: { label: "LinkedIn", Icon: RiLinkedinFill },
  whatsapp: { label: "WhatsApp", Icon: RiWhatsappLine },
};

/** Round icon links for every filled-in siteConfig.socials entry (plus WhatsApp). tone="dark" on green. */
export default function SocialLinks({ tone = "light", className }) {
  const links = Object.entries(siteConfig.socials).filter(([, url]) => url);
  if (siteConfig.contact.whatsapp) links.push(["whatsapp", whatsappHref(siteConfig.contact.whatsapp)]);
  if (!links.length) return <DevHint>socials</DevHint>;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {links.map(([network, url]) => {
        const { label, Icon } = NETWORKS[network] ?? { label: network, Icon: RiGlobalLine };
        return (
          <li key={network}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} on ${label}`}
              className={cn(
                "center size-10 rounded-full border transition-colors duration-300",
                tone === "dark"
                  ? "border-paper/20 text-paper hover:bg-paper hover:text-brand"
                  : "border-line text-ink hover:border-brand hover:bg-brand hover:text-paper",
              )}
            >
              <Icon size={18} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
