"use client";

import { useEffect, useRef, useState } from "react";
import type { OpenMenu } from "./navbar.constants";

type MenuKey = Exclude<OpenMenu, null>;

const CLOSE_DELAY_MS = 150;

/**
 * Behaviour of the floating navbar: hide-on-scroll, hover-safe mega menus (with a short close
 * delay), outside-click / Escape dismissal and focus restoration.
 */
export function useNavbarState() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const lastScrollY = useRef(0);
  const closeTimerRef = useRef<number | null>(null);
  const headerContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<MenuKey, HTMLButtonElement | null>>({
    apps: null,
    resources: null,
    support: null,
    studio: null,
  });

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openOnHover = (key: MenuKey) => {
    cancelScheduledClose();
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, CLOSE_DELAY_MS);
  };

  const toggleMenu = (key: MenuKey) => {
    cancelScheduledClose();
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    return () => cancelScheduledClose();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (mobileOpen || openMenu !== null) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 72) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    if (!mobileOpen && openMenu === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelScheduledClose();
        if (openMenu !== null) {
          const targetTrigger = triggerRefs.current[openMenu];
          setOpenMenu(null);
          targetTrigger?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        openMenu !== null &&
        headerContainerRef.current &&
        !headerContainerRef.current.contains(e.target as Node)
      ) {
        cancelScheduledClose();
        setOpenMenu(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [mobileOpen, openMenu]);

  return {
    hidden,
    scrolled,
    mobileOpen,
    setMobileOpen,
    openMenu,
    setOpenMenu,
    closeMenu: () => setOpenMenu(null),
    triggerRefs,
    menuButtonRef,
    headerContainerRef,
    cancelScheduledClose,
    openOnHover,
    scheduleClose,
    toggleMenu,
  };
}
