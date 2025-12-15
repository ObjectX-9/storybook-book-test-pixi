import React from 'react';
import { PixiCanvas } from './components/PixiCanvas';
import * as PIXI from 'pixi.js';

function App() {
  const handleAppReady = (app: PIXI.Application) => {
    // Simple demo scene
    const text = new PIXI.Text('PixiJS 8 + React + Vite Demo', {
      fontSize: 32,
      fill: 0xffffff,
      fontWeight: 'bold'
    });
    text.x = 200;
    text.y = 250;
    
    const graphics = new PIXI.Graphics();
    graphics.circle(400, 300, 50);
    graphics.fill(0xff6b6b);
    
    app.stage.addChild(text, graphics);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>PixiJS API Demo Project</h1>
      <p>Run Storybook to see all the PixiJS API demos: <code>pnpm storybook</code></p>
      <PixiCanvas onAppReady={handleAppReady} />
    </div>
  );
}

export default App;