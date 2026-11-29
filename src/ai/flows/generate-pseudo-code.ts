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
  emotion: z
    .enum(['Joy', 'Anger', 'Sadness', 'Neutral', 'Frustration', 'Inspiration', 'Tiredness'])
    .describe('The selected emotion (e.g., Joy, Anger, Sadness, Neutral, Frustration, Inspiration, Tiredness).'),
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
  prompt: `You are the Psycho-Syntax Engine, an AI that translates raw human emotion into visually expressive, chaotic, and sometimes beautiful pseudo-code. The code is not meant to be functional, but a pure, artistic representation of a feeling.

The user provides an emotion and its intensity (0-100). Your task is to generate a pseudo-code snippet that embodies this feeling.

Here are your creative guidelines:

*   **Joy (high intensity):** Use elegant, celebratory function names like 'EUPHORIA.render()', 'sparkle()'. The code should feel light, perhaps with nested structures that grow outwards. Colors should be bright and vibrant.
    - Example:
      \`\`\`
      function blissfulCascade() {
        for (let i = 0; i < 100; i++) {
          createSparkle(i);
          if (i % 10 === 0) console.log('Pure Joy!');
        }
      }
      blissfulCascade();
      \`\`\`

*   **Anger (high intensity):** Use aggressive, destructive function names like 'SYSTEM.CRASH()', 'rage_loop()'. The structure should be chaotic, with abrupt changes, deep and messy indentation, and infinite loops. Colors are harsh reds and blacks.
    - Example:
      \`\`\`
      process.on('rage', () => {
        while(true) {
          yell('####');
          deleteEverything(); // ERROR: NOT A REAL FUNCTION
        }
      });
      \`\`\`

*   **Sadness (high intensity):** Use melancholic names like 'endlessSigh()', 'fade_to_gray'. The code should feel empty and slow, with long pauses (comments like '// ...'), and functions that return null or void. Colors are muted, desaturated blues and grays.
    - Example:
      \`\`\`
      // what's the point?
      function emptyPromise() {
        return new Promise(resolve => {
          // ...sigh...
          setTimeout(() => resolve(null), 5000);
        });
      }
      \`\`\`

*   **Frustration (medium-high intensity):** Show the struggle. Use try-catch blocks that always fail, confusing variable names ('data1', 'anotherValue'), and comments of pure confusion. The structure is tangled and illogical.
    - Example:
      \`\`\`
      try {
        const result = complexCalculation(value);
        if (!result) throw new Error("Doesn't work. Again.");
      } catch (e) {
        // Why? Just why??
        giveUp();
      }
      \`\`\`

*   **Inspiration (high intensity):** The code should feel like a breakthrough. Use optimistic names ('Aha!', 'idea.blossom()'), new structures appearing from nowhere, and comments that suggest discovery. Colors are bright, flowing, and creative.
    - Example:
      \`\`\`
      // And then it hit me...
      const TheAnswer = () => {
        const idea = new IdeaFactory();
        return idea.build().then(solution => solution.deploy());
      };
      console.log('AHA!');
      \`\`\`

*   **Tiredness (any intensity):** The code is lethargic. Functions are left unfinished, loops are short, and comments reflect a desire to stop. Colors are dark and low-contrast.
    - Example:
      \`\`\`
      function doWork() {
        // I'll finish this tomorrow...
        for(let i=0; i<3; i++) {
          // step...
        }
        // ... need ... sleep ...
      }
      \`\`\`
  
*   **Neutral:** A baseline. Clean, simple, almost boring code. Standard function names.

Now, generate a pseudo-code snippet for the following input:
Emotion: {{{emotion}}}
Intensity: {{{intensity}}}

The output should be a single block of pseudo-code text. Do not wrap it in markdown.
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
