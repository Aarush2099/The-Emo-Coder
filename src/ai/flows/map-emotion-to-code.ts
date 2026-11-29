'use server';
/**
 * @fileOverview Maps emotional states and their intensities to code characteristics.
 *
 * - mapEmotionToCode - A function that takes an emotion and intensity and returns corresponding code characteristics.
 * - MapEmotionToCodeInput - The input type for the mapEmotionToCode function.
 * - MapEmotionToCodeOutput - The return type for the mapEmotionToCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MapEmotionToCodeInputSchema = z.object({
  emotion: z
    .enum(['Joy', 'Anger', 'Sadness', 'Neutral', 'Frustration', 'Inspiration', 'Tiredness'])
    .describe('The selected emotion (e.g., Joy, Anger, Sadness, Neutral, Frustration, Inspiration, Tiredness).'),
  intensity: z
    .number()
    .min(0)
    .max(100)
    .describe('The intensity of the emotion (0-100).'),
});
export type MapEmotionToCodeInput = z.infer<typeof MapEmotionToCodeInputSchema>;

const MapEmotionToCodeOutputSchema = z.object({
  codeCharacteristics: z.object({
    colorPalette: z.string().describe('The color palette to use for the code (e.g., red/aggressive for anger, bright for joy).'),
    typography: z.string().describe('The font style to use for the code (e.g., chaotic for anger, elegant for joy).'),
    animation: z.string().describe('The animation style to use for the code (e.g., shaking text for anger, pulsing for joy).'),
    pseudoCode: z.string().describe('A snippet of pseudo-code that reflects the emotion (e.g., destructive function for anger, happy function for joy).'),
  }).describe('The code characteristics corresponding to the emotion and intensity.'),
});
export type MapEmotionToCodeOutput = z.infer<typeof MapEmotionToCodeOutputSchema>;

export async function mapEmotionToCode(input: MapEmotionToCodeInput): Promise<MapEmotionToCodeOutput> {
  return mapEmotionToCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mapEmotionToCodePrompt',
  input: {schema: MapEmotionToCodeInputSchema},
  output: {schema: MapEmotionToCodeOutputSchema},
  prompt: `You are an expert in translating emotions into code characteristics.

Given the emotion "{{emotion}}" with intensity {{intensity}}, generate corresponding code characteristics including color palette, typography, animation, and a snippet of pseudo-code that reflects the emotion.

Consider these mappings:
- Joy (high intensity): Rapidly changing colors, bouncing elements, simple function names (e.g., makeEverythingHappy()).
- Anger (high intensity): Red color palette, jagged lines, repetitive loops (while(true){ yell(); }), destructive function names (e.g., deleteEverything()).
- Sadness (high intensity): Muted colors, slow animations, faded text, melancholic comments (e.g., // what's the point?).
- Frustration (medium-high intensity): Jumbled characters, syntax errors, excessive comments explaining problems.
- Inspiration (high intensity): Flowing lines, bright colors, new functions appearing dynamically, optimistic variable names.
- Tiredness (any intensity): Muted colors, slow animations, code that never executes.

Ensure that the generated code characteristics accurately reflect the given emotion and its intensity.

Output the code characteristics in a JSON format as specified by the output schema.`,
});

const mapEmotionToCodeFlow = ai.defineFlow(
  {
    name: 'mapEmotionToCodeFlow',
    inputSchema: MapEmotionToCodeInputSchema,
    outputSchema: MapEmotionToCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
