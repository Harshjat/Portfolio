// This is a server-side file!
'use server';

/**
 * @fileOverview A flow to personalize the cosmic background effects based on user interaction data.
 *
 * - personalizeBackground - A function that personalizes the cosmic background effects.
 * - PersonalizeBackgroundInput - The input type for the personalizeBackground function.
 * - PersonalizeBackgroundOutput - The return type for the personalizeBackground function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeBackgroundInputSchema = z.object({
  interactionData: z.object({
    starDensity: z.number().describe('The density of stars in the background (0-1).'),
    meteorFrequency: z.number().describe('The frequency of meteor trails (0-1).'),
    cosmicParticleIntensity: z.number().describe('The intensity of cosmic particles (0-1).'),
    userActions: z.array(z.string()).describe('An array of user actions on the website.'),
  }).describe('User interaction data to personalize the background.'),
});

export type PersonalizeBackgroundInput = z.infer<typeof PersonalizeBackgroundInputSchema>;

const PersonalizeBackgroundOutputSchema = z.object({
  starDensity: z.number().describe('The personalized star density (0-1).'),
  meteorFrequency: z.number().describe('The personalized meteor frequency (0-1).'),
  cosmicParticleIntensity: z.number().describe('The personalized cosmic particle intensity (0-1).'),
  explanation: z.string().describe('Explanation of personalization decisions.'),
});

export type PersonalizeBackgroundOutput = z.infer<typeof PersonalizeBackgroundOutputSchema>;

export async function personalizeBackground(input: PersonalizeBackgroundInput): Promise<PersonalizeBackgroundOutput> {
  return personalizeBackgroundFlow(input);
}

const personalizeBackgroundPrompt = ai.definePrompt({
  name: 'personalizeBackgroundPrompt',
  input: {schema: PersonalizeBackgroundInputSchema},
  output: {schema: PersonalizeBackgroundOutputSchema},
  prompt: `You are an AI tasked with personalizing the cosmic background effects of a portfolio website based on user interaction data.

  Given the following user interaction data, determine the optimal values for star density, meteor frequency, and cosmic particle intensity to create a unique and engaging experience for the user.

  Interaction Data:
  Star Density: {{{interactionData.starDensity}}}
  Meteor Frequency: {{{interactionData.meteorFrequency}}}
  Cosmic Particle Intensity: {{{interactionData.cosmicParticleIntensity}}}
  User Actions: {{#each interactionData.userActions}}- {{{this}}}\n{{/each}}

  Consider the user's actions on the website and adjust the background effects accordingly. For example, if the user frequently clicks on projects with a space theme, increase the star density and cosmic particle intensity.

  Provide an explanation of your personalization decisions in the explanation field.

  Output the personalized values for star density, meteor frequency, and cosmic particle intensity.

  Ensure that the output values are within the range of 0 to 1.
  `, 
});

const personalizeBackgroundFlow = ai.defineFlow(
  {
    name: 'personalizeBackgroundFlow',
    inputSchema: PersonalizeBackgroundInputSchema,
    outputSchema: PersonalizeBackgroundOutputSchema,
  },
  async input => {
    const {output} = await personalizeBackgroundPrompt(input);
    return output!;
  }
);
