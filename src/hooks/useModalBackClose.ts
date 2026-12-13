"use client";

import { useEffect, useRef } from "react";

/**
 * Coordinates Escape key, body scroll locking, and mobile/browser Back (popstate)
 * gestures for modals and fullscreen drawers without corrupting history.
 */
export function useModalBackClose(
  isOpen: boolean,
  onClose: () => void,
  options: { lockScroll?: boolean } = {}
) {
  const { lockScroll = true } = options;
  const onCloseRef = useRef(onClose);
  const pushedRef = useRef(false);
  const closedByPopRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    closedByPopRef.current = false;
    pushedRef.current = true;
    window.history.pushState({ reoModal: Date.now() }, "");

    let prevOverflow = "";
    if (lockScroll) {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
      }
    };

    const handlePopState = () => {
      if (!pushedRef.current) return;
      pushedRef.current = false;
      closedByPopRef.current = true;
      onCloseRef.current();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);

    return () => {
      if (lockScroll) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);

      if (pushedRef.current && !closedByPopRef.current) {
        pushedRef.current = false;
        window.history.back();
      }
    };
  }, [isOpen, lockScroll]);
}
