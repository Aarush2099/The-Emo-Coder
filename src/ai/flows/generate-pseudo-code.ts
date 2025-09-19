'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating pseudo-code snippets that reflect the selected emotion and its intensity.
 *
 * - generatePseudoCode - A function that generates pseudo-code based on emotion and intensity.
 * - GeneratePseudoCodeInput - The input type for the generatePseudoCode function.
 * - GeneratePseudoCodeOutput - The return type for the generatePseudoCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePseudoCodeInputSchema = z.object({
  emotion: z.string().describe('The selected emotion (e.g., Joy, Anger, Sadness, Neutral, Frustration, Inspiration, Tiredness).'),
  intensity: z.number().min(0).max(100).describe('The intensity of the emotion (0-100).'),
});
export type GeneratePseudoCodeInput = z.infer<typeof GeneratePseudoCodeInputSchema>;

const GeneratePseudoCodeOutputSchema = z.object({
  pseudoCode: z.string().describe('The generated pseudo-code snippet reflecting the emotion and intensity.'),
});
export type GeneratePseudoCodeOutput = z.infer<typeof GeneratePseudoCodeOutputSchema>;

export async function generatePseudoCode(input: GeneratePseudoCodeInput): Promise<GeneratePseudoCodeOutput> {
  return generatePseudoCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePseudoCodePrompt',
  input: {schema: GeneratePseudoCodeInputSchema},
  output: {schema: GeneratePseudoCodeOutputSchema},
  prompt: `You are an AI assistant that generates pseudo-code snippets based on the given emotion and its intensity.

  The generated code should visually represent the emotion.

  Here are some examples:
  * Joy (high intensity): Rapidly changing colors in code, bouncing/sparkling elements, simple and elegant (but maybe redundant) function names (e.g., makeEverythingHappy(), celebrateSuccess()).
  * Anger (high intensity): Red/aggressive color palette, jagged lines, erratic indentation, repetitive loops (while(true){ yell(); }), destructive function names (e.g., deleteEverything(), crashSystem()).
  * Sadness (high intensity): Muted/desaturated colors, slow animations, faded text, melancholic comments (e.g., // what's the point?, /* sigh */), functions that lead nowhere (void emptyFunction() {}).
  * Frustration (medium-high intensity): Jumbled characters, syntax errors highlighted in red, excessive comments explaining problems, functions with many try-catch blocks or if (error) { giveUp(); }.
  * Inspiration (high intensity): Flowing lines, bright colors, new functions appearing dynamically, console.log("AHA!"), optimistic variable names (futureIsBright, innovativeIdea).

  Emotion: {{{emotion}}}
  Intensity: {{{intensity}}}

  Generate a pseudo-code snippet that reflects the emotion and its intensity:
  `,
});

const generatePseudoCodeFlow = ai.defineFlow(
  {
    name: 'generatePseudoCodeFlow',
    inputSchema: GeneratePseudoCodeInputSchema,
    outputSchema: GeneratePseudoCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
