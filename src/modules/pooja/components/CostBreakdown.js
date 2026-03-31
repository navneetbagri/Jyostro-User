import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, fp } from '../../../Utils/responsive';

const CostBreakdown = ({ serviceCost, kitCost, includeKit }) => {
  const total = includeKit ? serviceCost + kitCost : serviceCost;

  return (
    <View style={styles.container}>
      <Row label="SERVICE COST" value={`₹${serviceCost.toLocaleString('en-IN')}`} />
      {includeKit && (
        <Row label="KIT COST" value={`₹${kitCost.toLocaleString('en-IN')}`} />
      )}
      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>ALL AROUND TOTAL</Text>
        <Text style={styles.totalValue}>
          ₹{total.toLocaleString('en-IN')}
        </Text>
      </View>
    </View>
  );
};

const Row = memo(({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
));

const styles = StyleSheet.create({
  container: {
    marginTop: hp(8),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(8),
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: bookingTheme.navy,
    letterSpacing: 0.3,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: bookingTheme.borderLight,
    marginVertical: hp(6),
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: bookingTheme.primaryOrange,
    letterSpacing: 0.3,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: bookingTheme.primaryOrange,
  },
});

export default memo(CostBreakdown);
