
import { useEffect } from 'react';

interface PerformanceMetrics {
  pageLoad: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  cumulativeLayoutShift?: number;
}

export const usePerformanceMonitor = (pageName: string) => {
  useEffect(() => {
    const measurePerformance = () => {
      if ('performance' in window) {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const paint = performance.getEntriesByType('paint');
        
        const metrics: PerformanceMetrics = {
          pageLoad: navigation.loadEventEnd - navigation.loadEventStart,
        };
        
        // First Contentful Paint
        const fcp = paint.find(entry => entry.name === 'first-contentful-paint');
        if (fcp) {
          metrics.firstContentfulPaint = fcp.startTime;
        }
        
        // Log metrics (in a real app, send to analytics)
        console.log(`Performance metrics for ${pageName}:`, metrics);
        
        // Monitor Core Web Vitals
        if ('web-vitals' in window) {
          // This would require web-vitals library in a real implementation
          // For now, we'll use the performance observer
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.entryType === 'largest-contentful-paint') {
                metrics.largestContentfulPaint = entry.startTime;
              }
              if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
                metrics.cumulativeLayoutShift = (metrics.cumulativeLayoutShift || 0) + (entry as any).value;
              }
            }
          });
          
          observer.observe({ entryTypes: ['largest-contentful-paint', 'layout-shift'] });
          
          return () => observer.disconnect();
        }
      }
    };
    
    // Measure after page load
    if (document.readyState === 'complete') {
      measurePerformance();
    } else {
      window.addEventListener('load', measurePerformance);
      return () => window.removeEventListener('load', measurePerformance);
    }
  }, [pageName]);
};

export const logError = (error: Error, context?: string) => {
  console.error('Application Error:', {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href
  });
  
  // In a real app, send to error tracking service
  // Example: Sentry, LogRocket, etc.
};
