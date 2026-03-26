import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { fp } from '../../Utils/responsive';

const ServiceDetailBodyText = memo(({ children }) => (
  <Text style={styles.text}>{children}</Text>
));

const styles = StyleSheet.create({
  text: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    lineHeight: fp(22),
    color: colors.textSecondary,
  },
});

ServiceDetailBodyText.displayName = 'ServiceDetailBodyText';

export default ServiceDetailBodyText;
