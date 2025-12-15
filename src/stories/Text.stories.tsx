import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/Text',
  component: PixiCanvas,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicText: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const text = new PIXI.Text('Hello PixiJS!', {
        fontFamily: 'Arial',
        fontSize: 36,
        fill: 0xffffff,
      });
      
      text.x = 100;
      text.y = 100;
      
      app.stage.addChild(text);
    }
  }
};

export const StyledText: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      const style = new PIXI.TextStyle({
        fontFamily: 'Arial',
        fontSize: 48,
        fontWeight: 'bold',
        fill: ['#ffffff', '#00ff99'], // gradient
        stroke: '#4a1850',
        strokeThickness: 5,
        dropShadow: true,
        dropShadowColor: '#000000',
        dropShadowBlur: 4,
        dropShadowAngle: Math.PI / 6,
        dropShadowDistance: 6,
        wordWrap: true,
        wordWrapWidth: 440,
      });
      
      const text = new PIXI.Text('Styled Text with Gradient and Shadow', style);
      text.x = 50;
      text.y = 150;
      
      app.stage.addChild(text);
    }
  }
};

export const MultipleTextStyles: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // Simple text
      const simpleText = new PIXI.Text('Simple Text', {
        fontSize: 24,
        fill: 0xffffff
      });
      simpleText.position.set(50, 50);
      
      // Bold text
      const boldText = new PIXI.Text('Bold Text', {
        fontSize: 24,
        fontWeight: 'bold',
        fill: 0xff6b6b
      });
      boldText.position.set(50, 100);
      
      // Italic text
      const italicText = new PIXI.Text('Italic Text', {
        fontSize: 24,
        fontStyle: 'italic',
        fill: 0x4ecdc4
      });
      italicText.position.set(50, 150);
      
      // Outlined text
      const outlinedText = new PIXI.Text('Outlined Text', {
        fontSize: 24,
        fill: 0xffe66d,
        stroke: 0x000000,
        strokeThickness: 2
      });
      outlinedText.position.set(50, 200);
      
      app.stage.addChild(simpleText, boldText, italicText, outlinedText);
    }
  }
};