import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Particle System',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

interface Particle {
  sprite: PIXI.Sprite;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export const SimpleParticles: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const particles: Particle[] = [];
      const container = new PIXI.Container();
      app.stage.addChild(container);
      
      // Create particle texture
      const graphics = new PIXI.Graphics();
      graphics.circle(0, 0, 3);
      graphics.fill(0xffffff);
      const particleTexture = app.renderer.generateTexture(graphics);
      
      const createParticle = (x: number, y: number) => {
        const sprite = new PIXI.Sprite(particleTexture);
        sprite.anchor.set(0.5);
        sprite.x = x;
        sprite.y = y;
        sprite.tint = Math.random() * 0xffffff;
        
        const particle: Particle = {
          sprite,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 0.5) * 10 - 5,
          life: 60,
          maxLife: 60
        };
        
        particles.push(particle);
        container.addChild(sprite);
      };
      
      // Create particles on click
      app.stage.eventMode = 'static';
      app.stage.on('pointerdown', (event) => {
        const pos = event.data.global;
        for (let i = 0; i < 20; i++) {
          createParticle(pos.x, pos.y);
        }
      });
      
      // Update particles
      app.ticker.add(() => {
        for (let i = particles.length - 1; i >= 0; i--) {
          const particle = particles[i];
          
          particle.sprite.x += particle.vx;
          particle.sprite.y += particle.vy;
          particle.vy += 0.2; // gravity
          particle.life--;
          
          // Fade out
          particle.sprite.alpha = particle.life / particle.maxLife;
          
          // Remove dead particles
          if (particle.life <= 0) {
            container.removeChild(particle.sprite);
            particles.splice(i, 1);
          }
        }
      });
      
      // Add instruction text
      const text = new PIXI.Text('Click anywhere to create particles!', {
        fontSize: 16,
        fill: 0xffffff
      });
      text.x = 250;
      text.y = 50;
      app.stage.addChild(text);
    }
  }
};

export const FireworkParticles: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const particles: Particle[] = [];
      const container = new PIXI.Container();
      app.stage.addChild(container);
      
      // Create particle texture
      const graphics = new PIXI.Graphics();
      graphics.circle(0, 0, 2);
      graphics.fill(0xffffff);
      const particleTexture = app.renderer.generateTexture(graphics);
      
      const createFirework = (x: number, y: number) => {
        const colors = [0xff6b6b, 0x4ecdc4, 0xffe66d, 0xa8e6cf, 0xffd93d];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        for (let i = 0; i < 50; i++) {
          const angle = (Math.PI * 2 * i) / 50;
          const speed = 2 + Math.random() * 6;
          
          const sprite = new PIXI.Sprite(particleTexture);
          sprite.anchor.set(0.5);
          sprite.x = x;
          sprite.y = y;
          sprite.tint = color;
          
          const particle: Particle = {
            sprite,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 120,
            maxLife: 120
          };
          
          particles.push(particle);
          container.addChild(sprite);
        }
      };
      
      // Auto-create fireworks
      let timer = 0;
      app.ticker.add(() => {
        timer++;
        
        // Create new firework every 60 frames
        if (timer % 60 === 0) {
          createFirework(
            100 + Math.random() * (app.screen.width - 200),
            100 + Math.random() * (app.screen.height - 200)
          );
        }
        
        // Update particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const particle = particles[i];
          
          particle.sprite.x += particle.vx;
          particle.sprite.y += particle.vy;
          particle.vx *= 0.98; // friction
          particle.vy *= 0.98;
          particle.vy += 0.1; // gravity
          particle.life--;
          
          // Fade out
          particle.sprite.alpha = particle.life / particle.maxLife;
          particle.sprite.scale.set(particle.sprite.alpha);
          
          // Remove dead particles
          if (particle.life <= 0) {
            container.removeChild(particle.sprite);
            particles.splice(i, 1);
          }
        }
      });
    }
  }
};