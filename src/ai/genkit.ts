import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const gemini25flash = googleAI.model('gemini-2.5-flash');

export const ai = genkit({
  plugins: [googleAI()],
});
