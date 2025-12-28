
import { useEffect, useState } from 'react';

export const useStaggeredAnimation = (
  itemCount: number, 
  delay: number = 100,
  threshold: number = 0.1
) => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(itemCount).fill(false));
  const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!containerRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate items with stagger effect
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems(prev => {
                const newState = [...prev];
                newState[i] = true;
                return newState;
              });
            }, i * delay);
          }
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(containerRef);

    return () => observer.disconnect();
  }, [containerRef, itemCount, delay, threshold]);

  return { visibleItems, setContainerRef };
};

export const getItemStyle = (isVisible: boolean, index: number) => ({
  opacity: isVisible ? 1 : 0,
  transform: `translateY(${isVisible ? 0 : 20}px)`,
  transition: `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`
});
