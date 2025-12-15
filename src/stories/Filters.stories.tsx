import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Filters',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BlurFilter: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create a sprite
      const graphics = new PIXI.Graphics();
      graphics.rect(0, 0, 200, 150);
      graphics.fill(0xff6b6b);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      sprite.x = 100;
      sprite.y = 100;
      
      // Apply blur filter
      const blurFilter = new PIXI.BlurFilter();
      blurFilter.blur = 5;
      sprite.filters = [blurFilter];
      
      app.stage.addChild(sprite);
    }
  }
};

export const ColorMatrixFilter: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create a colorful sprite
      const graphics = new PIXI.Graphics();
      graphics.rect(0, 0, 100, 100);
      graphics.fill(0xff6b6b);
      graphics.rect(100, 0, 100, 100);
      graphics.fill(0x4ecdc4);
      graphics.rect(0, 100, 100, 100);
      graphics.fill(0xffe66d);
      graphics.rect(100, 100, 100, 100);
      graphics.fill(0xa8e6cf);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      sprite.x = 200;
      sprite.y = 150;
      
      // Apply color matrix filter (sepia effect)
      const colorMatrix = new PIXI.ColorMatrixFilter();
      colorMatrix.sepia();
      sprite.filters = [colorMatrix];
      
      app.stage.addChild(sprite);
    }
  }
};

export const MultipleFilters: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create text
      const text = new PIXI.Text('Filtered Text', {
        fontSize: 48,
        fill: 0xffffff,
        fontWeight: 'bold'
      });
      text.x = 150;
      text.y = 200;
      
      // Apply multiple filters
      const blurFilter = new PIXI.BlurFilter();
      blurFilter.blur = 2;
      
      const colorMatrix = new PIXI.ColorMatrixFilter();
      colorMatrix.hue(45); // Rotate hue by 45 degrees
      
      text.filters = [blurFilter, colorMatrix];
      
      app.stage.addChild(text);
    }
  }
};

export const AnimatedFilter: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create a sprite
      const graphics = new PIXI.Graphics();
      graphics.circle(0, 0, 80);
      graphics.fill(0x4ecdc4);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      sprite.x = 400;
      sprite.y = 300;
      sprite.anchor.set(0.5);
      
      // Apply animated blur filter
      const blurFilter = new PIXI.BlurFilter();
      sprite.filters = [blurFilter];
      
      let time = 0;
      app.ticker.add(() => {
        time += 0.05;
        blurFilter.blur = Math.sin(time) * 5 + 5; // Oscillate blur between 0 and 10
      });
      
      app.stage.addChild(sprite);
    }
  }
};