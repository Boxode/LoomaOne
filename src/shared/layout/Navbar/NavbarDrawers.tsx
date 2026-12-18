"use client";

import type { SiteContent } from "@/features/landing/content";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { OpenMenu } from "./navbar.constants";
import { AppsDrawerPanel } from "./drawers/AppsDrawerPanel";
import { ResourcesDrawerPanel } from "./drawers/ResourcesDrawerPanel";
import { StudioDrawerPanel } from "./drawers/StudioDrawerPanel";
import { SupportDrawerPanel } from "./drawers/SupportDrawerPanel";

interface NavbarDrawersProps {
  nav: SiteContent["nav"];
  openMenu: Exclude<OpenMenu, null>;
  onClose: () => void;
  onOpenMenu: (key: Exclude<OpenMenu, null>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

/** Desktop mega-menu container; each panel lives in `./drawers`. */
export function NavbarDrawers({
  nav,
  openMenu,
  onClose,
  onOpenMenu,
  onMouseEnter,
  onMouseLeave,
}: NavbarDrawersProps) {
  const { isSpanish } = useLocale();

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute inset-x-0 top-full hidden pt-2.5 lg:block"
    >
      {openMenu === "apps" && (
        <AppsDrawerPanel
          nav={nav}
          isSpanish={isSpanish}
          onClose={onClose}
          onOpenMenu={onOpenMenu}
        />
      )}
      {openMenu === "resources" && <ResourcesDrawerPanel nav={nav} onClose={onClose} />}
      {openMenu === "support" && (
        <SupportDrawerPanel nav={nav} isSpanish={isSpanish} onClose={onClose} />
      )}
      {openMenu === "studio" && <StudioDrawerPanel nav={nav} isSpanish={isSpanish} />}
    </div>
  );
}
