import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const TimeSlotPicker = ({ slots, selectedId, onSelect }) => (
  <View style={styles.grid}>
    {slots.map(slot => (
      <SlotChip
        key={slot.id}
        slot={slot}
        selected={selectedId === slot.id}
        onSelect={onSelect}
      />
    ))}
  </View>
);

const SlotChip = memo(({ slot, selected, onSelect }) => {
  const handlePress = useCallback(() => {
    onSelect(slot.id);
  }, [slot.id, onSelect]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipIcon, selected && styles.chipIconSelected]}>
        {slot.icon}
      </Text>
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {slot.time}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  chip: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(24),
    paddingVertical: hp(12),
    marginBottom: hp(12),
    borderWidth: 1,
    borderColor: bookingTheme.borderLight,
  },
  chipSelected: {
    backgroundColor: bookingTheme.primaryOrange,
    borderColor: bookingTheme.primaryOrange,
  },
  chipIcon: {
    fontSize: fp(14),
    marginRight: wp(6),
  },
  chipIconSelected: {
    color: colors.white,
  },
  chipText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: bookingTheme.navy,
  },
  chipTextSelected: {
    color: colors.white,
  },
});

export default memo(TimeSlotPicker);
