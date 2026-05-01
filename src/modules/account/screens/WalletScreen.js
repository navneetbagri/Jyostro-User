import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import fonts from '../../../theme/fonts';
import colors from '../../../theme/colors';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const WalletScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={styles.backRow}>
        <Text style={styles.backIcon}>‹</Text>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      <Text style={styles.title}>Wallet</Text>
      <Text style={styles.sub}>
        Balance and transactions will appear here.
      </Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBg,
    paddingHorizontal: wp(20),
    paddingTop: hp(8),
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  backIcon: {
    fontSize: fp(28),
    color: colors.primary,
    fontFamily: fonts.bold,
    marginRight: wp(4),
  },
  backText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.primary,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: bookingTheme.navy,
  },
  sub: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: bookingTheme.muted,
  },
});

export default WalletScreen;
