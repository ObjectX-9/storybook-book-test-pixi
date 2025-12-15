import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Sprites',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicSprite: Story = {
  args: {
    onAppReady: async (app: PIXI.Application) => {
      // Create a simple colored texture
      const graphics = new PIXI.Graphics();
      graphics.rect(0, 0, 64, 64);
      graphics.fill(0xff0000);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      
      sprite.x = 100;
      sprite.y = 100;
      
      app.stage.addChild(sprite);
    }
  }
};

export const SpriteWithTransforms: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create multiple sprites with different transforms
      const graphics = new PIXI.Graphics();
      graphics.rect(0, 0, 50, 50);
      graphics.fill(0x00ff00);
      
      const texture = app.renderer.generateTexture(graphics);
      
      // Original sprite
      const sprite1 = new PIXI.Sprite(texture);
      sprite1.x = 100;
      sprite1.y = 100;
      
      // Scaled sprite
      const sprite2 = new PIXI.Sprite(texture);
      sprite2.x = 200;
      sprite2.y = 100;
      sprite2.scale.set(1.5);
      
      // Rotated sprite
      const sprite3 = new PIXI.Sprite(texture);
      sprite3.x = 350;
      sprite3.y = 100;
      sprite3.rotation = Math.PI / 4;
      sprite3.anchor.set(0.5);
      
      // Tinted sprite
      const sprite4 = new PIXI.Sprite(texture);
      sprite4.x = 100;
      sprite4.y = 200;
      sprite4.tint = 0xff00ff;
      
      app.stage.addChild(sprite1, sprite2, sprite3, sprite4);
    }
  }
};

export const AnimatedSprite: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Create a sprite that rotates
      const graphics = new PIXI.Graphics();
      graphics.rect(-25, -25, 50, 50);
      graphics.fill(0x0000ff);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      
      sprite.x = 400;
      sprite.y = 300;
      sprite.anchor.set(0.5);
      
      app.stage.addChild(sprite);
      
      // Animation loop
      app.ticker.add(() => {
        sprite.rotation += 0.02;
      });
    }
  }
};