import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Basic Shapes',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Rectangle: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const graphics = new PIXI.Graphics();
      graphics.rect(100, 100, 200, 150);
      graphics.fill(0xff0000);
      app.stage.addChild(graphics);
    }
  }
};

export const Circle: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const graphics = new PIXI.Graphics();
      graphics.circle(400, 300, 100);
      graphics.fill(0x00ff00);
      app.stage.addChild(graphics);
    }
  }
};

export const Polygon: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const graphics = new PIXI.Graphics();
      const path = [
        200, 200,
        300, 150,
        400, 200,
        350, 300,
        250, 300
      ];
      graphics.poly(path);
      graphics.fill(0x0000ff);
      app.stage.addChild(graphics);
    }
  }
};

export const MultipleShapes: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Rectangle
      const rect = new PIXI.Graphics();
      rect.rect(50, 50, 100, 80);
      rect.fill(0xff6b6b);
      
      // Circle
      const circle = new PIXI.Graphics();
      circle.circle(250, 90, 40);
      circle.fill(0x4ecdc4);
      
      // Rounded Rectangle
      const roundedRect = new PIXI.Graphics();
      roundedRect.roundRect(350, 50, 120, 80, 15);
      roundedRect.fill(0xffe66d);
      
      // Ellipse
      const ellipse = new PIXI.Graphics();
      ellipse.ellipse(400, 250, 80, 50);
      ellipse.fill(0xa8e6cf);
      
      app.stage.addChild(rect, circle, roundedRect, ellipse);
    }
  }
};