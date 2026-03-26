import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { serviceDetailSpacing } from '../../theme/serviceDetailSpacing';
import { wp, hp, fp } from '../../Utils/responsive';

const ServiceDetailPriceCard = memo(
  ({ salePrice, originalPrice, duration, style }) => (
    <View style={[styles.card, style]}>
      <View>
        <Text style={styles.label}>Offer price</Text>
        <Text style={styles.sale}>₹ {salePrice.toFixed(2)}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.original}>₹ {originalPrice.toFixed(2)}</Text>
        <Text style={styles.duration}>{duration}</Text>
      </View>
    </View>
  )
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: serviceDetailSpacing.screenPaddingH,
    backgroundColor: colors.surface,
    borderRadius: serviceDetailSpacing.cardRadius,
    paddingVertical: hp(14),
    paddingHorizontal: serviceDetailSpacing.cardPadding,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(4),
    elevation: 3,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.textSecondary,
    marginBottom: hp(4),
  },
  sale: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: colors.primary,
  },
  right: {
    alignItems: 'flex-end',
  },
  original: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
    marginBottom: hp(4),
  },
  duration: {
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.textPrimary,
  },
});

ServiceDetailPriceCard.displayName = 'ServiceDetailPriceCard';

export default ServiceDetailPriceCard;
