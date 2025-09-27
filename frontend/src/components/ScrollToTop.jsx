// File: frontend/src/components/ScrollToTop.jsx
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** Smooth page transitions with immediate top positioning on new pages */
export default function ScrollToTop() {
  const location = useLocation();
  const prevLocationRef = useRef();
  const isInitialLoadRef = useRef(true);

  useEffect(() => {
    const currentPath = location.pathname;
    const prevPath = prevLocationRef.current;

    // Skip scroll behavior on initial page load
    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      prevLocationRef.current = currentPath;
      return;
    }

    // Only scroll to top when navigating to a different page
    if (currentPath !== prevPath) {
      // Use requestAnimationFrame to ensure smooth transition
      requestAnimationFrame(() => {
        // Set scroll position immediately but smoothly
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
    }

    // Update the previous location
    prevLocationRef.current = currentPath;
  }, [location.pathname]);

  return null;
}