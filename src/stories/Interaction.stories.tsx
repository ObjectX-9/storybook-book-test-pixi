import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Interaction',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ClickableSprite: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const graphics = new PIXI.Graphics();
      graphics.rect(0, 0, 150, 100);
      graphics.fill(0xff6b6b);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      sprite.x = 200;
      sprite.y = 200;
      
      // Make it interactive
      sprite.eventMode = 'static';
      sprite.cursor = 'pointer';
      
      sprite.on('pointerdown', () => {
        sprite.tint = Math.random() * 0xffffff;
      });
      
      app.stage.addChild(sprite);
      
      // Add instruction text
      const text = new PIXI.Text('Click the rectangle to change its color!', {
        fontSize: 16,
        fill: 0xffffff
      });
      text.x = 150;
      text.y = 100;
      app.stage.addChild(text);
    }
  }
};

export const DraggableSprite: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const graphics = new PIXI.Graphics();
      graphics.circle(0, 0, 50);
      graphics.fill(0x4ecdc4);
      
      const texture = app.renderer.generateTexture(graphics);
      const sprite = new PIXI.Sprite(texture);
      sprite.x = 300;
      sprite.y = 250;
      sprite.anchor.set(0.5);
      
      // Make it draggable
      sprite.eventMode = 'static';
      sprite.cursor = 'pointer';
      
      let dragging = false;
      let dragOffset = { x: 0, y: 0 };
      
      sprite.on('pointerdown', (event) => {
        dragging = true;
        const position = event.data.global;
        dragOffset.x = position.x - sprite.x;
        dragOffset.y = position.y - sprite.y;
        sprite.alpha = 0.7;
      });
      
      app.stage.on('pointermove', (event) => {
        if (dragging) {
          const position = event.data.global;
          sprite.x = position.x - dragOffset.x;
          sprite.y = position.y - dragOffset.y;
        }
      });
      
      app.stage.on('pointerup', () => {
        if (dragging) {
          dragging = false;
          sprite.alpha = 1;
        }
      });
      
      app.stage.addChild(sprite);
      
      // Add instruction text
      const text = new PIXI.Text('Drag the circle around!', {
        fontSize: 16,
        fill: 0xffffff
      });
      text.x = 250;
      text.y = 100;
      app.stage.addChild(text);
    }
  }
};

export const HoverEffects: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const createHoverSprite = (x: number, y: number, color: number) => {
        const graphics = new PIXI.Graphics();
        graphics.roundRect(0, 0, 120, 80, 10);
        graphics.fill(color);
        
        const texture = app.renderer.generateTexture(graphics);
        const sprite = new PIXI.Sprite(texture);
        sprite.x = x;
        sprite.y = y;
        
        sprite.eventMode = 'static';
        sprite.cursor = 'pointer';
        
        const originalScale = sprite.scale.x;
        
        sprite.on('pointerover', () => {
          sprite.scale.set(originalScale * 1.1);
          sprite.tint = 0xffffff;
        });
        
        sprite.on('pointerout', () => {
          sprite.scale.set(originalScale);
          sprite.tint = 0xffffff;
        });
        
        return sprite;
      };
      
      const sprite1 = createHoverSprite(100, 150, 0xff6b6b);
      const sprite2 = createHoverSprite(250, 150, 0x4ecdc4);
      const sprite3 = createHoverSprite(400, 150, 0xffe66d);
      
      app.stage.addChild(sprite1, sprite2, sprite3);
      
      // Add instruction text
      const text = new PIXI.Text('Hover over the rectangles!', {
        fontSize: 16,
        fill: 0xffffff
      });
      text.x = 250;
      text.y = 100;
      app.stage.addChild(text);
    }
  }
};