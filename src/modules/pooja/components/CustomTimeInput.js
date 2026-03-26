import React, { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const formatTime12 = date => {
  let h = date.getHours();
  const m = date.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const mm = m < 10 ? `0${m}` : m;
  return `${h < 10 ? '0' : ''}${h}:${mm} ${ampm}`;
};

const CustomTimeInput = ({
  pickerDate,
  showPicker,
  displayValue,
  onOpenPicker,
  onPickerChange,
  onPickerDismiss,
}) => (
  <View>
    <Text style={styles.divider}>OR SELECT CUSTOM TIME</Text>
    <Pressable onPress={onOpenPicker} style={styles.inputRow}>
      <Text style={styles.clockIcon}>🕐</Text>
      <Text style={[styles.valueText, !displayValue && styles.placeholder]}>
        {displayValue || 'HH:MM AM/PM'}
      </Text>
    </Pressable>

    {showPicker && (
      <DateTimePicker
        value={pickerDate}
        mode="time"
        is24Hour={false}
        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
        onChange={onPickerChange}
        onTouchCancel={onPickerDismiss}
      />
    )}

    <Text style={styles.note}>
      Custom slots are subject to priest availability
    </Text>
  </View>
);

CustomTimeInput.formatTime12 = formatTime12;

const styles = StyleSheet.create({
  divider: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: fp(11),
    letterSpacing: 0.8,
    color: bookingTheme.muted,
    marginTop: hp(4),
    marginBottom: hp(14),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(28),
    paddingHorizontal: wp(16),
    paddingVertical: hp(14),
    borderWidth: 1,
    borderColor: bookingTheme.borderLight,
  },
  clockIcon: {
    fontSize: fp(18),
    marginRight: wp(10),
  },
  valueText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  placeholder: {
    color: bookingTheme.muted,
  },
  note: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: fp(11),
    color: bookingTheme.muted,
    marginTop: hp(8),
  },
});

export default memo(CustomTimeInput);
