import { Platform } from 'react-native';

const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
  italic: 'Poppins-Italic',
  light: 'Poppins-Light',
  /**
   * Bold serif for onboarding hero copy (Playfair / Bodoni-like).
   * iOS: Georgia; Android: system serif. Drop PlayfairDisplay-Bold.ttf into
   * src/Assets/Fonts/, add to react-native.config.js assets, and set
   * PLAYFAIR_DISPLAY = 'PlayfairDisplay-Bold' after linking.
   */
  onboardingSerif: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
};

export default fonts;
