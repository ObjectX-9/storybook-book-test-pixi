import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Animation',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const RotatingSprites: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const sprites: PIXI.Sprite[] = [];
      
      for (let i = 0; i < 5; i++) {
        const graphics = new PIXI.Graphics();
        graphics.rect(-25, -25, 50, 50);
        graphics.fill(0xff0000 + i * 0x003300);
        
        const texture = app.renderer.generateTexture(graphics);
        const sprite = new PIXI.Sprite(texture);
        
        sprite.x = 150 + i * 100;
        sprite.y = 200;
        sprite.anchor.set(0.5);
        
        sprites.push(sprite);
        app.stage.addChild(sprite);
      }
      
      app.ticker.add(() => {
        sprites.forEach((sprite, index) => {
          sprite.rotation += 0.02 * (index + 1);
        });
      });
    }
  }
};

export const BouncingBalls: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const balls: Array<{
        sprite: PIXI.Sprite;
        vx: number;
        vy: number;
      }> = [];
      
      for (let i = 0; i < 10; i++) {
        const graphics = new PIXI.Graphics();
        graphics.circle(0, 0, 15 + Math.random() * 20);
        graphics.fill(Math.random() * 0xffffff);
        
        const texture = app.renderer.generateTexture(graphics);
        const sprite = new PIXI.Sprite(texture);
        
        sprite.x = Math.random() * app.screen.width;
        sprite.y = Math.random() * app.screen.height;
        sprite.anchor.set(0.5);
        
        balls.push({
          sprite,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 0.5) * 10
        });
        
        app.stage.addChild(sprite);
      }
      
      app.ticker.add(() => {
        balls.forEach(ball => {
          ball.sprite.x += ball.vx;
          ball.sprite.y += ball.vy;
          
          // Bounce off walls
          if (ball.sprite.x <= 0 || ball.sprite.x >= app.screen.width) {
            ball.vx *= -1;
          }
          if (ball.sprite.y <= 0 || ball.sprite.y >= app.screen.height) {
            ball.vy *= -1;
          }
          
          // Keep within bounds
          ball.sprite.x = Math.max(0, Math.min(app.screen.width, ball.sprite.x));
          ball.sprite.y = Math.max(0, Math.min(app.screen.height, ball.sprite.y));
        });
      });
    }
  }
};

export const SineWaveAnimation: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const sprites: PIXI.Sprite[] = [];
      const numSprites = 20;
      
      for (let i = 0; i < numSprites; i++) {
        const graphics = new PIXI.Graphics();
        graphics.circle(0, 0, 10);
        graphics.fill(0x4ecdc4);
        
        const texture = app.renderer.generateTexture(graphics);
        const sprite = new PIXI.Sprite(texture);
        
        sprite.x = 50 + i * 35;
        sprite.y = 300;
        sprite.anchor.set(0.5);
        
        sprites.push(sprite);
        app.stage.addChild(sprite);
      }
      
      let time = 0;
      app.ticker.add(() => {
        time += 0.1;
        sprites.forEach((sprite, index) => {
          sprite.y = 300 + Math.sin(time + index * 0.3) * 100;
        });
      });
    }
  }
};