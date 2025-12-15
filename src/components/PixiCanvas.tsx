import React, { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';

interface PixiCanvasProps {
  width?: number;
  height?: number;
  backgroundColor?: number;
  onAppReady?: (app: PIXI.Application) => void;
}

export const PixiCanvas: React.FC<PixiCanvasProps> = ({
  width = 800,
  height = 600,
  backgroundColor = 0x1099bb,
  onAppReady
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const initApp = async () => {
      const app = new PIXI.Application();
      
      await app.init({
        width,
        height,
        backgroundColor,
        antialias: true,
      });

      canvasRef.current!.appendChild(app.canvas);
      appRef.current = app;

      if (onAppReady) {
        onAppReady(app);
      }
    };

    initApp();

    return () => {
      if (appRef.current) {
        appRef.current.destroy(true);
        appRef.current = null;
      }
    };
  }, [width, height, backgroundColor, onAppReady]);

  return <div ref={canvasRef} style={{ display: 'inline-block' }} />;
};