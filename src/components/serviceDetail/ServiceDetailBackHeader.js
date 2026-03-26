import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { serviceDetailSpacing } from '../../theme/serviceDetailSpacing';
import { wp, hp, fp } from '../../Utils/responsive';

const ServiceDetailBackHeader = memo(({ title = 'Service details', onBack }) => (
  <View style={styles.row}>
    <TouchableOpacity
      style={styles.backBtn}
      onPress={onBack}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <Text style={styles.backIcon}>‹</Text>
    </TouchableOpacity>
    <Text style={styles.title} numberOfLines={1}>
      {title}
    </Text>
    <View style={styles.side} />
  </View>
));

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: serviceDetailSpacing.screenPaddingH,
    paddingVertical: serviceDetailSpacing.screenPaddingTop,
  },
  backBtn: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(12),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: colors.white,
    fontSize: fp(28),
    lineHeight: fp(30),
    marginTop: hp(-2),
    fontFamily: fonts.bold,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.semiBold,
    fontSize: fp(17),
    color: colors.textPrimary,
    paddingHorizontal: wp(8),
  },
  side: {
    width: wp(40),
  },
});

ServiceDetailBackHeader.displayName = 'ServiceDetailBackHeader';

export default ServiceDetailBackHeader;
