import { wp, hp } from '../Utils/responsive';

/**
 * Layout tokens for Service Detail (Figma node ~460:564 — 375pt width baseline).
 * Keeps padding/margin consistent across subcomponents.
 */
export const serviceDetailSpacing = {
  screenPaddingH: wp(16),
  screenPaddingTop: hp(8),
  sectionGap: hp(20),
  blockGap: hp(12),
  cardPadding: wp(16),
  heroRadius: wp(16),
  cardRadius: wp(14),
  heroHeight: hp(232),
  priceOverlap: hp(14),
  footerPaddingH: wp(16),
  footerPaddingV: hp(12),
};
