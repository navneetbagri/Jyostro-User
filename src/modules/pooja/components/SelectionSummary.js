import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const DAYS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday',
  'Thursday', 'Friday', 'Saturday',
];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const formatDate = (year, month, day) => {
  const d = new Date(year, month, day);
  return `${DAYS[d.getDay()]}, ${day} ${MONTHS[month]} ${year}`;
};

const SelectionSummary = ({ year, month, day, slotTime, slotLabel }) => {
  const dateStr = formatDate(year, month, day);

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>📅</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.tag}>YOUR SELECTION</Text>
        <Text style={styles.date}>{dateStr}</Text>
        <Text style={styles.slot}>
          Slot: {slotTime}
          {slotLabel ? ` (${slotLabel})` : ''}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(14),
    padding: wp(14),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.05,
    shadowRadius: wp(4),
    elevation: 2,
  },
  iconWrap: {
    width: wp(48),
    height: wp(48),
    borderRadius: wp(24),
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(12),
  },
  icon: {
    fontSize: fp(22),
  },
  textWrap: {
    flex: 1,
  },
  tag: {
    fontFamily: fonts.bold,
    fontSize: fp(10),
    letterSpacing: 0.8,
    color: bookingTheme.primaryOrange,
    marginBottom: hp(2),
  },
  date: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.navy,
  },
  slot: {
    marginTop: hp(2),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
});

export default memo(SelectionSummary);
