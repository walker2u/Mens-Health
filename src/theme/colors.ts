import { TextStyle } from 'react-native';

export const colors = {
  background: '#0a0a0f', // Deep navy/black
  surface: '#12121c', // Slightly lighter for cards
  primary: '#00f0ff', // Glowing cyan accent
  secondary: '#ff0055', // Glowing red/pink accent
  textMain: '#ffffff',
  textMuted: '#8b8b99',
  success: '#00cc66',
  warning: '#ffcc00',
  error: '#ff3333',
  border: '#2a2a35'
};

// Typography constants
export const typography: Record<string, TextStyle> = {
  h1: { fontSize: 32, fontWeight: '700', color: colors.textMain },
  h2: { fontSize: 24, fontWeight: '600', color: colors.textMain },
  h3: { fontSize: 20, fontWeight: '600', color: colors.textMain },
  body: { fontSize: 16, color: colors.textMuted },
  caption: { fontSize: 12, color: colors.textMuted },
};
