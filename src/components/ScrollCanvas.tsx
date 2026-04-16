import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

interface ScrollCanvasProps {
  children?: React.ReactNode;
}

const ScrollCanvas: React.FC<ScrollCanvasProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const frameCount = 300;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 25,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const promises = [];

    const preloadImages = async () => {
      for (let i = 1; i <= frameCount; i++) {
        const frameIndex = i.toString().padStart(3, '0');
        const src = `/assets/ezgif-5ec2bde50a9f8390-png/ezgif-frame-${frameIndex}.png`;
        const promise = new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            loadedCount++;
            if (isMounted) setLoadProgress(Math.floor((loadedCount / frameCount) * 100));
            resolve(img);
          };
          img.onerror = () => resolve(new Image());
        });
        promises.push(promise);
      }
      const results = await Promise.all(promises);
      if (isMounted) {
        setImages(results);
        setIsLoading(false);
      }
    };

    preloadImages();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const render = (progress: number) => {
      const animationStart = 0.01; 
      const animationProgress = Math.max(0, (progress - animationStart) / (1 - animationStart));
      const index = Math.min(frameCount - 1, Math.floor(animationProgress * frameCount));
      const img = images[index];
      
      if (img && img.width > 0) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width; drawHeight = canvas.width / imgRatio;
          offsetX = 0; offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio; drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2; offsetY = 0;
        }
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    const unsubscribe = smoothProgress.on('change', (latest) => render(latest));
    render(smoothProgress.get());
    return () => unsubscribe();
  }, [images, smoothProgress]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Simple Global Transitions
  const staticOpacity = useTransform(smoothProgress, [0, 0.05, 0.1], [1, 1, 0]);
  const canvasOpacity = useTransform(smoothProgress, [0.03, 0.08], [0, 1]);

  return (
    <div ref={containerRef} className="relative bg-bg-dark">
      <div className="fixed inset-0 w-full h-screen overflow-hidden z-0 pointer-events-none">
        <motion.div 
           style={{ opacity: staticOpacity, backgroundImage: "url('/img/spa/1.jpg')" }}
           className="absolute inset-0 bg-cover bg-center z-0"
        >
           <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>

        <motion.div style={{ opacity: canvasOpacity }} className="absolute inset-0 z-10">
          <canvas ref={canvasRef} className="w-full h-full object-cover" />
          {/* Enhanced readability vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black"></div>
        </motion.div>
      </div>

      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
};

export default ScrollCanvas;
