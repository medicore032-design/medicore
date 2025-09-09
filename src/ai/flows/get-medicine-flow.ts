
'use server';

/**
 * @fileOverview A medicine information retrieval agent.
 *
 * - getMedicineInfo - A function that fetches medicine details.
 * - MedicineInfoInput - The input type for the getMedicineInfo function.
 * - MedicineInfoOutput - The return type for the getMedicineInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MedicineInfoInputSchema = z.object({
  name: z.string().describe('The name of the medicine to search for.'),
});
export type MedicineInfoInput = z.infer<typeof MedicineInfoInputSchema>;

const MedicineInfoOutputSchema = z.object({
  name: z.string().describe('The name of the medicine.'),
  composition: z.string().describe('The chemical composition of the medicine.'),
  popular_brands_india: z.array(z.object({
    name: z.string(),
    price_inr: z.string(),
  })).describe('A list of 3-4 popular brand names for the medicine in India with their approximate prices.'),
  warnings: z.array(z.string()).describe('Important warnings and precautions related to the medicine.'),
  expiry: z.string().describe('Typical expiry information for the medicine, e.g., "Typically 2 years from manufacture date".'),
  interactions: z.array(z.string()).describe('Known drug interactions.'),
  usage_timings: z.array(z.string()).describe('Recommended usage timings and dosage, e.g., "1 tablet every 6 hours".'),
  additional_info: z.array(z.string()).describe('Additional information like storage, overdose, and pregnancy safety.')
});
export type MedicineInfoOutput = z.infer<typeof MedicineInfoOutputSchema>;

const prompt = ai.definePrompt({
    name: "getMedicineInfoPrompt",
    input: { schema: MedicineInfoInputSchema },
    output: { schema: MedicineInfoOutputSchema },
    prompt: `You are a helpful medical information assistant. For the medicine "{{name}}", provide the following information relevant to India.

    - name: The name of the medicine.
    - composition: The active chemical ingredient.
    - popular_brands_india: A list of 3-4 top brand names available in India and their approximate price in INR.
    - warnings: A list of key warnings and precautions.
    - interactions: A list of common drug interactions.
    - usage_timings: A list of typical usage instructions (e.g., "1 tablet after meals, twice a day").
    - expiry: Typical shelf life, like "2 years from manufacture date".
    - additional_info: A list of other key details like storage advice ("Store in a cool, dry place"), overdose information, and pregnancy/breastfeeding safety.

    Ensure all information is concise and easy to understand for a general audience.
    `,
});

const getMedicineInfoFlow = ai.defineFlow(
  {
    name: 'getMedicineInfoFlow',
    inputSchema: MedicineInfoInputSchema,
    outputSchema: MedicineInfoOutputSchema,
  },
  async ({ name }) => {
    const { output } = await prompt({ name });
    if (!output) {
      throw new Error(`Could not find information for medicine: ${name}`);
    }
    return output;
  }
);

export async function getMedicineInfo(input: MedicineInfoInput): Promise<MedicineInfoOutput> {
  return getMedicineInfoFlow(input);
}
