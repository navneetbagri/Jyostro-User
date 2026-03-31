import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const TogglePills = ({ options, selectedId, onSelect }) => (
  <View style={styles.row}>
    {options.map(opt => (
      <Pill
        key={opt.id}
        option={opt}
        selected={selectedId === opt.id}
        onSelect={onSelect}
      />
    ))}
  </View>
);

const Pill = memo(({ option, selected, onSelect }) => {
  const handlePress = useCallback(() => {
    onSelect(option.id);
  }, [option.id, onSelect]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.pill, selected && styles.pillSelected]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {option.label}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: wp(12),
  },
  pill: {
    paddingVertical: hp(10),
    paddingHorizontal: wp(24),
    borderRadius: wp(24),
    backgroundColor: bookingTheme.cardWhite,
    borderWidth: 1,
    borderColor: bookingTheme.borderLight,
  },
  pillSelected: {
    backgroundColor: bookingTheme.primaryOrange,
    borderColor: bookingTheme.primaryOrange,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: bookingTheme.navy,
  },
  labelSelected: {
    color: colors.white,
  },
});

export default memo(TogglePills);
