import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

import BookingCalendar from '../components/BookingCalendar';
import TimeSlotPicker from '../components/TimeSlotPicker';
import CustomTimeInput from '../components/CustomTimeInput';
import SelectionSummary from '../components/SelectionSummary';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const TIME_SLOTS = [
  { id: 't1', time: '06:00 AM', label: 'Early Morning Pooja', icon: '☀️' },
  { id: 't2', time: '09:00 AM', label: 'Morning Pooja', icon: '✴️' },
  { id: 't3', time: '12:00 PM', label: 'Afternoon Pooja', icon: '✳️' },
  { id: 't4', time: '04:00 PM', label: 'Evening Pooja', icon: '🌅' },
];

const ScheduleBookingScreen = ({ route, navigation }) => {
  const { serviceId, serviceData, flow, addressId, venueId, platform, phone, email } =
    route.params || {};
  const insets = useSafeAreaInsets();

  const today = useMemo(() => new Date(), []);
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedSlotId, setSelectedSlotId] = useState(TIME_SLOTS[0].id);
  const [customTime, setCustomTime] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const pickerDateRef = useRef(new Date());

  const selectedSlot = useMemo(
    () => TIME_SLOTS.find(s => s.id === selectedSlotId),
    [selectedSlotId],
  );

  const onPrevMonth = useCallback(() => {
    setMonth(prev => {
      if (prev === 0) {
        setYear(y => y - 1);
        return 11;
      }
      return prev - 1;
    });
    setSelectedDay(1);
  }, []);

  const onNextMonth = useCallback(() => {
    setMonth(prev => {
      if (prev === 11) {
        setYear(y => y + 1);
        return 0;
      }
      return prev + 1;
    });
    setSelectedDay(1);
  }, []);

  const onSelectDay = useCallback(day => {
    setSelectedDay(day);
  }, []);

  const onSelectSlot = useCallback(id => {
    setSelectedSlotId(id);
    setCustomTime('');
    setShowTimePicker(false);
  }, []);

  const onOpenTimePicker = useCallback(() => {
    setShowTimePicker(true);
  }, []);

  const onTimePickerChange = useCallback((event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (event.type === 'dismissed') {
      return;
    }
    if (selectedDate) {
      pickerDateRef.current = selectedDate;
      const formatted = CustomTimeInput.formatTime12(selectedDate);
      setCustomTime(formatted);
      setSelectedSlotId(null);
    }
  }, []);

  const onTimePickerDismiss = useCallback(() => {
    setShowTimePicker(false);
  }, []);

  const displayTime = customTime || selectedSlot?.time || '';
  const displayLabel = customTime ? 'Custom Time' : selectedSlot?.label || '';

  const footerPad = Math.max(insets.bottom, hp(12));

  const onConfirm = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.poojaKitSelection, {
      serviceId,
      serviceData: serviceData || null,
      date: { year, month, day: selectedDay },
      timeSlot: displayTime,
      flow,
      addressId,
      venueId,
      platform,
      phone,
      email,
    });
  }, [
    addressId,
    displayTime,
    email,
    flow,
    month,
    navigation,
    phone,
    platform,
    selectedDay,
    serviceData,
    serviceId,
    venueId,
    year,
  ]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Schedule Date & Time</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: hp(100) + footerPad },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.dateLabelRow}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <Text style={styles.monthHint}>
            {MONTH_NAMES[month]} {year}
          </Text>
        </View>

        <BookingCalendar
          year={year}
          month={month}
          selectedDay={selectedDay}
          onSelectDay={onSelectDay}
          onPrevMonth={onPrevMonth}
          onNextMonth={onNextMonth}
        />

        <Text style={[styles.sectionTitle, styles.sectionGap]}>
          Available Time Slots
        </Text>

        <TimeSlotPicker
          slots={TIME_SLOTS}
          selectedId={selectedSlotId}
          onSelect={onSelectSlot}
        />

        <CustomTimeInput
          pickerDate={pickerDateRef.current}
          showPicker={showTimePicker}
          displayValue={customTime}
          onOpenPicker={onOpenTimePicker}
          onPickerChange={onTimePickerChange}
          onPickerDismiss={onTimePickerDismiss}
        />

        <View style={styles.summaryGap}>
          <SelectionSummary
            year={year}
            month={month}
            day={selectedDay}
            slotTime={displayTime}
            slotLabel={displayLabel}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <CustomButton
          title="Confirm Slot"
          onPress={onConfirm}
          buttonColor={colors.primary}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(16),
    paddingVertical: hp(10),
  },
  backIcon: {
    fontSize: fp(32),
    color: bookingTheme.primaryOrange,
    fontFamily: fonts.bold,
    width: wp(36),
    lineHeight: fp(36),
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: bookingTheme.navy,
  },
  headerSpacer: { width: wp(36) },
  scroll: {
    paddingHorizontal: wp(16),
    paddingTop: hp(4),
  },
  dateLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  monthHint: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: bookingTheme.primaryOrange,
  },
  sectionGap: {
    marginTop: hp(22),
    marginBottom: hp(14),
  },
  summaryGap: {
    marginTop: hp(16),
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: wp(16),
    paddingTop: hp(10),
    backgroundColor: bookingTheme.screenBg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: bookingTheme.borderLight,
  },
});

export default ScheduleBookingScreen;
