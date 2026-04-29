import { createTheme, createText, createBox } from '@shopify/restyle';

const palette = {
  // Brand Colors
  primary: '#030213',
  white: '#FFFFFF',
  black: '#000000',
  
  // Slate Scale (Backgrounds & Text)
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate500: '#64748B',
  slate800: '#1E293B',
  
  // Gradients (Start/End pairs)
  emerald400: '#34D399',
  teal500: '#14B8A6',
  cyan500: '#06B6D4',
  
  amber400: '#FBBF24',
  orange500: '#F97316',
  amber50: '#FFFBEB',
  
  blue400: '#60A5FA',
  indigo500: '#6366F1',
  
  purple400: '#C084FC',
  pink500: '#EC4899',
  
  rose400: '#FB7185',
  red500: '#EF4444',
};

const theme = createTheme({
  colors: {
    mainBackground: palette.slate50,
    cardPrimaryBackground: palette.white,
    textPrimary: palette.slate800,
    textSecondary: palette.slate500,
    textWhite: palette.white,
    
    border: palette.slate100,
    accent: palette.teal500,
    danger: palette.red500,
    warning: palette.amber400,
    warningLight: palette.amber50,
    
    // Gradient aliases for UI usage
    heroStart: palette.emerald400,
    heroMid: palette.teal500,
    heroEnd: palette.cyan500,
    
    actionChildrenStart: palette.amber400,
    actionChildrenEnd: palette.orange500,
    
    actionPlansStart: palette.blue400,
    actionPlansEnd: palette.indigo500,
    
    actionChatStart: palette.emerald400,
    actionChatEnd: palette.teal500,
    
    actionGamesStart: palette.purple400,
    actionGamesEnd: palette.pink500,
    
    actionTipsStart: palette.rose400,
    actionTipsEnd: palette.red500,
  },
  spacing: {
    none: 0,
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadii: {
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
    xxl: 32,
  },
  textVariants: {
    defaults: {
      fontSize: 16,
      color: 'textPrimary',
    },
    header: {
      fontWeight: 'bold',
      fontSize: 24,
      color: 'textPrimary',
    },
    body: {
      fontSize: 16,
      color: 'textPrimary',
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: 'mainBackground',
    },
  },
  breakpoints: {
    phone: 0,
    tablet: 768,
  },
});

export type Theme = typeof theme;
export const Box = createBox<Theme>();
export const Text = createText<Theme>();

export default theme;
