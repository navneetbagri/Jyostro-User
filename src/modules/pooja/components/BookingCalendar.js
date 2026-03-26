import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const getCalendarRows = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const rows = [];
  let week = new Array(firstDay).fill(null);

  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d);
    if (week.length === 7) {
      rows.push(week);
      week = [];
    }
  }
  if (week.length > 0) {
    while (week.length < 7) {
      week.push(null);
    }
    rows.push(week);
  }
  return rows;
};

const BookingCalendar = ({
  year,
  month,
  selectedDay,
  onSelectDay,
  onPrevMonth,
  onNextMonth,
}) => {
  const rows = useMemo(() => getCalendarRows(year, month), [year, month]);
  const monthLabel = `${MONTH_NAMES[month]} ${year}`;

  return (
    <View style={styles.container}>
      <View style={styles.navRow}>
        <Pressable onPress={onPrevMonth} hitSlop={12} style={styles.navBtn}>
          <Text style={styles.navArrow}>‹</Text>
        </Pressable>
        <Text style={styles.monthLabel}>{monthLabel}</Text>
        <Pressable onPress={onNextMonth} hitSlop={12} style={styles.navBtn}>
          <Text style={styles.navArrow}>›</Text>
        </Pressable>
      </View>

      <View style={styles.weekRow}>
        {DAYS.map((d, i) => (
          <Text key={`hdr-${i}`} style={styles.dayHeader}>
            {d}
          </Text>
        ))}
      </View>

      {rows.map((week, ri) => (
        <View key={`row-${ri}`} style={styles.weekRow}>
          {week.map((day, ci) => (
            <DayCell
              key={`${ri}-${ci}`}
              day={day}
              selected={day === selectedDay}
              onPress={onSelectDay}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const DayCell = memo(({ day, selected, onPress }) => {
  const handlePress = useCallback(() => {
    if (day) {
      onPress(day);
    }
  }, [day, onPress]);

  if (!day) {
    return <View style={styles.cell} />;
  }

  return (
    <Pressable onPress={handlePress} style={styles.cell}>
      <View style={[styles.dayCircle, selected && styles.dayCircleSelected]}>
        <Text style={[styles.dayText, selected && styles.dayTextSelected]}>
          {day}
        </Text>
      </View>
    </Pressable>
  );
});

const CELL_SIZE = wp(38);

const styles = StyleSheet.create({
  container: {
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(14),
    paddingVertical: hp(12),
    paddingHorizontal: wp(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.05,
    shadowRadius: wp(4),
    elevation: 2,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
    marginBottom: hp(12),
  },
  navBtn: {
    width: wp(32),
    height: wp(32),
    alignItems: 'center',
    justifyContent: 'center',
  },
  navArrow: {
    fontSize: fp(22),
    color: bookingTheme.navy,
    fontFamily: fonts.bold,
  },
  monthLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.navy,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  dayHeader: {
    width: CELL_SIZE,
    textAlign: 'center',
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: bookingTheme.muted,
    marginBottom: hp(6),
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: wp(34),
    height: wp(34),
    borderRadius: wp(17),
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: bookingTheme.primaryOrange,
  },
  dayText: {
    fontFamily: fonts.medium,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  dayTextSelected: {
    color: colors.white,
    fontFamily: fonts.bold,
  },
});

export default memo(BookingCalendar);
