import { useState, useEffect } from 'react';

export function useFrameLoader(frameCount: number) {
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(frameCount);

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      
      const handleLoad = () => {
        loadedCount++;
        loadedImages[i - 1] = img;
        setProgress(Math.round((loadedCount / frameCount) * 100));
        
        if (loadedCount === frameCount) {
          setFrames(loadedImages);
        }
      };

      img.onload = handleLoad;
      // In case of error, still advance progress so we don't block forever
      img.onerror = () => {
        console.warn(`Failed to load frame ${frameNumber}`);
        handleLoad();
      };
    }
  }, [frameCount]);

  return { frames, progress };
}
