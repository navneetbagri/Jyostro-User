import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../CustomButton';
import colors from '../../theme/colors';
import { serviceDetailSpacing } from '../../theme/serviceDetailSpacing';
import { hp } from '../../Utils/responsive';

const ServiceDetailBookFooter = memo(({ onBookPress, disabled }) => {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, hp(8));

  return (
    <View style={[styles.bar, { paddingBottom: bottom }]}>
      <CustomButton
        title="Book now"
        onPress={onBookPress}
        disabled={disabled}
        buttonColor={colors.primary}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: serviceDetailSpacing.footerPaddingH,
    paddingTop: serviceDetailSpacing.footerPaddingV,
    backgroundColor: colors.primaryLight,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
});

ServiceDetailBookFooter.displayName = 'ServiceDetailBookFooter';

export default ServiceDetailBookFooter;
