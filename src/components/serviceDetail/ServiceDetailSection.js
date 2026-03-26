import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { serviceDetailSpacing } from '../../theme/serviceDetailSpacing';
import { hp, fp } from '../../Utils/responsive';

const ServiceDetailSection = memo(({ title, children }) => (
  <View style={styles.wrap}>
    <Text style={styles.title}>{title}</Text>
    <View style={styles.body}>{children}</View>
  </View>
));

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: serviceDetailSpacing.screenPaddingH,
    marginTop: serviceDetailSpacing.sectionGap,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.textPrimary,
    marginBottom: hp(10),
  },
  body: {
    width: '100%',
  },
});

ServiceDetailSection.displayName = 'ServiceDetailSection';

export default ServiceDetailSection;
