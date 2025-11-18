import { HeadshotStyle } from './types';

export const HEADSHOT_STYLES: HeadshotStyle[] = [
  {
    id: 'corporate',
    name: 'Corporate Professional',
    description: 'Clean grey backdrop, soft lighting, suit or business attire.',
    promptFragment: 'Make this a professional corporate headshot. Use a clean grey studio backdrop. Ensure soft, even lighting. The subject should be wearing professional business attire.',
    icon: '🏢'
  },
  {
    id: 'startup',
    name: 'Modern Tech',
    description: 'Bright, modern office background with depth of field.',
    promptFragment: 'Make this a modern tech industry headshot. The background should be a blurred, bright modern office space. The subject should look approachable and professional.',
    icon: '💻'
  },
  {
    id: 'outdoor',
    name: 'Natural Outdoor',
    description: 'Natural light, blurred greenery or city park background.',
    promptFragment: 'Make this a professional outdoor headshot. Use natural lighting. The background should be blurred greenery or a city park setting, giving a fresh and approachable vibe.',
    icon: '🌳'
  },
  {
    id: 'studio-bw',
    name: 'Studio B&W',
    description: 'High contrast black and white artistic portrait.',
    promptFragment: 'Make this an artistic black and white studio portrait. Use high contrast lighting to emphasize facial features. Background should be solid black.',
    icon: '📸'
  },
  {
    id: 'custom',
    name: 'Custom Edit',
    description: 'Describe your own specific editing needs.',
    promptFragment: '', // Relies entirely on user input
    icon: '✨'
  }
];
