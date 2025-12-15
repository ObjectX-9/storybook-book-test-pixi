import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Containers',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicContainer: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const container = new PIXI.Container();
      
      // Add multiple shapes to the container
      const rect = new PIXI.Graphics();
      rect.rect(0, 0, 100, 100);
      rect.fill(0xff0000);
      
      const circle = new PIXI.Graphics();
      circle.circle(150, 50, 50);
      circle.fill(0x00ff00);
      
      container.addChild(rect, circle);
      container.x = 100;
      container.y = 100;
      
      app.stage.addChild(container);
    }
  }
};

export const NestedContainers: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const parentContainer = new PIXI.Container();
      parentContainer.x = 50;
      parentContainer.y = 50;
      
      // First child container
      const childContainer1 = new PIXI.Container();
      const rect1 = new PIXI.Graphics();
      rect1.rect(0, 0, 80, 80);
      rect1.fill(0xff6b6b);
      childContainer1.addChild(rect1);
      childContainer1.x = 0;
      childContainer1.y = 0;
      
      // Second child container
      const childContainer2 = new PIXI.Container();
      const rect2 = new PIXI.Graphics();
      rect2.rect(0, 0, 80, 80);
      rect2.fill(0x4ecdc4);
      childContainer2.addChild(rect2);
      childContainer2.x = 100;
      childContainer2.y = 0;
      
      // Third child container (nested deeper)
      const grandChildContainer = new PIXI.Container();
      const circle = new PIXI.Graphics();
      circle.circle(40, 40, 30);
      circle.fill(0xffe66d);
      grandChildContainer.addChild(circle);
      grandChildContainer.x = 200;
      grandChildContainer.y = 0;
      
      parentContainer.addChild(childContainer1, childContainer2, grandChildContainer);
      app.stage.addChild(parentContainer);
    }
  }
};

export const ContainerTransforms: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const container = new PIXI.Container();
      
      // Add shapes to container
      for (let i = 0; i < 5; i++) {
        const rect = new PIXI.Graphics();
        rect.rect(i * 60, 0, 50, 50);
        rect.fill(0xff0000 + i * 0x001100);
        container.addChild(rect);
      }
      
      // Position and transform the entire container
      container.x = 200;
      container.y = 200;
      container.pivot.set(150, 25); // Set pivot to center
      container.scale.set(0.8);
      container.rotation = Math.PI / 8;
      
      app.stage.addChild(container);
      
      // Animate the container
      app.ticker.add(() => {
        container.rotation += 0.01;
      });
    }
  }
};