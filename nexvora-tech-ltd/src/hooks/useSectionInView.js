import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function useSectionInView(options = { once: true, amount: 0.35 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, options);

  return { ref, isInView };
}
