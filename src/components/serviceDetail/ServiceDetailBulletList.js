import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { wp, hp, fp } from '../../Utils/responsive';

const BulletRow = memo(({ text }) => (
  <View style={styles.row}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.line}>{text}</Text>
  </View>
));

BulletRow.displayName = 'BulletRow';

const ServiceDetailBulletList = memo(({ items }) => (
  <View style={styles.list}>
    {items.map((text, i) => (
      <BulletRow key={`${i}-${text.slice(0, 12)}`} text={text} />
    ))}
  </View>
));

const styles = StyleSheet.create({
  list: {
    marginTop: hp(4),
  },
  row: {
    flexDirection: 'row',
    marginBottom: hp(10),
    paddingRight: wp(4),
  },
  bullet: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.primary,
    marginRight: wp(10),
    marginTop: hp(1),
  },
  line: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    lineHeight: fp(22),
    color: colors.textPrimary,
  },
});

ServiceDetailBulletList.displayName = 'ServiceDetailBulletList';

export default ServiceDetailBulletList;
