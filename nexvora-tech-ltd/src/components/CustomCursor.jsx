import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

function CustomCursor() {
  const [isFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false,
  );
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 24, stiffness: 220, mass: 0.4 });
  const smoothY = useSpring(cursorY, { damping: 24, stiffness: 220, mass: 0.4 });

  useEffect(() => {
    const moveCursor = (event) => {
      cursorX.set(event.clientX - 18);
      cursorY.set(event.clientY - 18);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  if (!isFinePointer) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border border-accent/80 mix-blend-screen"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}

export default CustomCursor;
