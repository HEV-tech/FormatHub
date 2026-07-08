import { useEffect, useState, useCallback } from 'react';

export function usePerformance() {
  const [lowPerformance, setLowPerformance] = useState(false);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const performanceTest = () => {
      const div = document.createElement('div');
      div.style.cssText =
        'position: fixed; opacity: 0; animation: pulse 1s infinite; z-index: -9999;';
      document.body.appendChild(div);

      let frames = 0;
      const startTime = performance.now();

      const countFrames = () => {
        frames++;
        requestAnimationFrame(countFrames);
      };

      countFrames();

      setTimeout(() => {
        const elapsed = (performance.now() - startTime) / 1000;
        const avgFps = Math.round(frames / elapsed);
        setFps(avgFps);

        if (avgFps < 30 || navigator.hardwareConcurrency < 4) {
          setLowPerformance(true);
        }

        document.body.removeChild(div);
      }, 2000);
    };

    if (document.visibilityState === 'visible') {
      performanceTest();
    } else {
      const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          performanceTest();
          document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
  }, []);

  return { lowPerformance, fps };
}
