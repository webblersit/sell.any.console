"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 320, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    setIsTouch(!hasFinePointer);
    if (!hasFinePointer) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(Boolean(target.closest('[data-cursor="hover"]')));
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleOver);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleOver);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isTouch) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        opacity: isVisible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: isHovering ? 64 : 22,
          height: isHovering ? 64 : 22,
          borderRadius: isHovering ? 12 : 999,
        }}
        transition={{ type: "spring", damping: 24, stiffness: 320 }}
        className="relative flex items-center justify-center border border-ink"
      >
        <motion.div
          animate={{ scale: isHovering ? 0 : 1, opacity: isHovering ? 0 : 1 }}
          className="h-1 w-1 rounded-full bg-ink"
        />
        {isHovering && (
          <>
            <span className="absolute -left-1 -top-1 h-3 w-3 border-l border-t border-cyan" />
            <span className="absolute -right-1 -top-1 h-3 w-3 border-r border-t border-cyan" />
            <span className="absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-cyan" />
            <span className="absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-cyan" />
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
