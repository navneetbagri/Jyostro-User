import React, { memo, useEffect, useRef } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const SegmentBar = memo(({ active }) => {
  const a0 = useRef(new Animated.Value(0.35)).current;
  const a1 = useRef(new Animated.Value(0.35)).current;
  const a2 = useRef(new Animated.Value(0.35)).current;
  useEffect(() => {
    if (!active) {
      [a0, a1, a2].forEach(v => v.setValue(0.35));
      return;
    }
    const loops = [a0, a1, a2].map((v, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 180),
          Animated.timing(v, {
            toValue: 1,
            duration: 420,
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 0.35,
            duration: 420,
            useNativeDriver: true,
          }),
        ]),
      ),
    );
    loops.forEach(l => l.start());
    return () => loops.forEach(l => l.stop());
  }, [active, a0, a1, a2]);

  return (
    <View style={styles.barRow}>
      {[a0, a1, a2].map((opacity, i) => (
        <Animated.View
          key={i}
          style={[styles.barSegment, { opacity }]}
        />
      ))}
    </View>
  );
});

const LookingForPanditModal = ({
  visible,
  submitting,
  errorMessage,
  modeLabel,
  totalKitCost,
  totalPrice,
  onRequestClose,
}) => {
  const canDismiss = !submitting;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={canDismiss ? onRequestClose : undefined}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={canDismiss ? onRequestClose : undefined}
          accessibilityState={{ disabled: !canDismiss }}
        />
        <View style={styles.sheet}>
          <Text style={styles.title}>Looking for Pandit</Text>

          <SegmentBar active={submitting} />

          <View style={styles.row}>
            <Text style={styles.label}>Pooja Mode</Text>
            <Text style={styles.valueOrange}>{modeLabel}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Total Kit Cost</Text>
            <Text style={styles.valueOrange}>
              ₹{Number(totalKitCost || 0).toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total Price</Text>
            <View style={styles.totalBadge}>
              <Text style={styles.totalBadgeText}>
                ₹{Number(totalPrice || 0).toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          {errorMessage ? (
            <Text style={styles.error}>{errorMessage}</Text>
          ) : null}
          {errorMessage && canDismiss ? (
            <Pressable onPress={onRequestClose} style={styles.dismissHit}>
              <Text style={styles.dismissText}>Close</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: bookingTheme.screenBg,
    borderTopLeftRadius: wp(22),
    borderTopRightRadius: wp(22),
    paddingHorizontal: wp(20),
    paddingTop: hp(22),
    paddingBottom: hp(28),
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: bookingTheme.navy,
    marginBottom: hp(14),
  },
  barRow: {
    flexDirection: 'row',
    marginBottom: hp(20),
  },
  barSegment: {
    flex: 1,
    height: hp(6),
    borderRadius: hp(3),
    backgroundColor: bookingTheme.primaryOrange,
    marginHorizontal: wp(3),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  valueOrange: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.primaryOrange,
  },
  totalLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.navy,
  },
  totalBadge: {
    backgroundColor: bookingTheme.primaryOrange,
    paddingHorizontal: wp(14),
    paddingVertical: hp(8),
    borderRadius: wp(12),
  },
  totalBadgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.cardWhite,
  },
  error: {
    marginTop: hp(8),
    fontFamily: fonts.medium,
    fontSize: fp(13),
    color: '#C62828',
  },
  dismissHit: {
    alignSelf: 'flex-end',
    marginTop: hp(10),
    paddingVertical: hp(6),
  },
  dismissText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.primaryOrange,
  },
});

export default memo(LookingForPanditModal);
