
'use server';

import { generatePseudoCode, GeneratePseudoCodeInput } from '@/ai/flows/generate-pseudo-code';

export async function getPseudoCode(data: GeneratePseudoCodeInput): Promise<{ success: boolean; code?: string; error?: string }> {
  try {
    const result = await generatePseudoCode(data);
    if (!result.pseudoCode) {
      return { success: false, error: 'AI failed to generate code. Please try again.' };
    }
    return { success: true, code: result.pseudoCode };
  } catch (error) {
    console.error('Error generating pseudo-code:', error);
    return { success: false, error: 'An unexpected error occurred while generating code.' };
  }
}
