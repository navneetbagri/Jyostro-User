import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';
import {
  expandServiceModeLabel,
  formatBookingDateTimeDisplay,
  formatServiceOtpDisplay,
} from '../bookingApi';

/** Simulated gateway delay (ms) before success or failure */
const PAYMENT_SIM_DELAY_MS = 2200;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF9E8',
  },
  watermarkWrap: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  watermarkLine: {
    position: 'absolute',
    left: wp(-40),
    right: wp(-40),
    fontFamily: fonts.regular,
    fontSize: fp(22),
    color: '#C9A227',
    opacity: 0.07,
    transform: [{ rotate: '-12deg' }],
  },
  scroll: {
    paddingHorizontal: wp(20),
    paddingTop: hp(8),
  },
  topLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(10),
  },
  topLoadingText: {
    marginLeft: wp(8),
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: bookingTheme.navy,
  },
  topSpacer: {
    height: hp(8),
  },
  heroIconWrap: {
    alignItems: 'center',
    marginTop: hp(4),
    marginBottom: hp(18),
  },
  heroIconGlow: {
    position: 'absolute',
    width: wp(88),
    height: wp(88),
    borderRadius: wp(44),
    backgroundColor: bookingTheme.primaryOrange,
    opacity: 0.2,
    top: hp(-4),
  },
  heroIconCircle: {
    width: wp(76),
    height: wp(76),
    borderRadius: wp(38),
    backgroundColor: bookingTheme.primaryOrange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: bookingTheme.primaryOrange,
    shadowOffset: { width: 0, height: hp(4) },
    shadowOpacity: 0.45,
    shadowRadius: wp(12),
    elevation: 8,
  },
  heroIconImg: {
    width: wp(40),
    height: wp(40),
  },
  heroTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: bookingTheme.navy,
    textAlign: 'center',
    marginBottom: hp(10),
  },
  heroSubtitle: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: bookingTheme.muted,
    textAlign: 'center',
    lineHeight: fp(21),
    marginBottom: hp(22),
    paddingHorizontal: wp(4),
  },
  otpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(16),
    padding: wp(16),
    marginBottom: hp(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(6),
    elevation: 3,
  },
  otpLeft: {
    flex: 1,
    paddingRight: wp(10),
  },
  otpCaps: {
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    letterSpacing: 0.8,
    color: bookingTheme.muted,
  },
  otpHint: {
    marginTop: hp(4),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  otpBox: {
    borderWidth: 1.5,
    borderColor: bookingTheme.primaryOrange,
    borderRadius: wp(12),
    paddingHorizontal: wp(14),
    paddingVertical: hp(10),
    minWidth: wp(100),
    alignItems: 'center',
  },
  otpDigits: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    letterSpacing: wp(2),
    color: bookingTheme.primaryOrange,
  },
  detailsCard: {
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(18),
    padding: wp(18),
    marginBottom: hp(12),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(6),
    elevation: 3,
  },
  detailsHeading: {
    fontFamily: fonts.bold,
    fontSize: fp(11),
    letterSpacing: 1,
    color: bookingTheme.primaryOrange,
    marginBottom: hp(14),
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailIconCircle: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(12),
  },
  paymentIconSuccess: {
    backgroundColor: '#2E7D32',
  },
  paymentIconFailed: {
    backgroundColor: '#C62828',
  },
  detailBody: {
    flex: 1,
    paddingTop: hp(2),
  },
  detailLabelCaps: {
    fontFamily: fonts.semiBold,
    fontSize: fp(10),
    letterSpacing: 0.6,
    color: bookingTheme.muted,
    marginBottom: hp(4),
  },
  detailValue: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.navy,
  },
  detailDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: bookingTheme.borderLight,
    marginVertical: hp(14),
    marginLeft: wp(52),
  },
  paymentTextSuccess: {
    color: '#2E7D32',
  },
  paymentTextProcessing: {
    color: bookingTheme.primaryOrange,
  },
  paymentTextFailed: {
    color: '#C62828',
  },
  retryBtn: {
    alignSelf: 'center',
    paddingVertical: hp(12),
    paddingHorizontal: wp(20),
    marginBottom: hp(8),
  },
  retryBtnPressed: {
    opacity: 0.75,
  },
  retryBtnText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: bookingTheme.primaryOrange,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: bookingTheme.borderLight,
    paddingHorizontal: wp(20),
    paddingTop: hp(12),
    backgroundColor: '#FFF9E8',
  },
  primaryBtn: {
    backgroundColor: bookingTheme.primaryOrange,
    borderRadius: wp(14),
    paddingVertical: hp(16),
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.9,
  },
  primaryBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.white,
    letterSpacing: 0.5,
  },
  linkHit: {
    alignItems: 'center',
    paddingVertical: hp(14),
  },
  linkText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.navy,
    opacity: 0.75,
  },
});

const WatermarkLayer = memo(() => (
  <View style={styles.watermarkWrap} pointerEvents="none">
    {Array.from({ length: 14 }).map((_, i) => (
      <Text
        key={i}
        style={[styles.watermarkLine, { top: hp(-20) + i * hp(56) }]}
        numberOfLines={1}
      >
        ॐ नमः शिवाय   ॐ नमः शिवाय   ॐ नमः शिवाय   ॐ नमः शिवाय
      </Text>
    ))}
  </View>
));

const DetailLine = memo(({ icon, label, value }) => (
  <View style={styles.detailRow}>
    <View style={styles.detailIconCircle}>
      <MaterialCommunityIcons
        name={icon}
        size={fp(18)}
        color={bookingTheme.muted}
      />
    </View>
    <View style={styles.detailBody}>
      <Text style={styles.detailLabelCaps}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
));

const PaymentStatusRow = memo(({ status }) => {
  const isSuccess = status === 'success';
  const isProcessing = status === 'processing';
  const isFailed = status === 'failed';

  return (
    <View style={styles.detailRow}>
      <View
        style={[
          styles.detailIconCircle,
          isSuccess && styles.paymentIconSuccess,
          isFailed && styles.paymentIconFailed,
        ]}
      >
        {isProcessing ? (
          <ActivityIndicator size="small" color={bookingTheme.primaryOrange} />
        ) : (
          <MaterialCommunityIcons
            name={isFailed ? 'close' : 'check'}
            size={fp(16)}
            color={colors.white}
          />
        )}
      </View>
      <View style={styles.detailBody}>
        <Text style={styles.detailLabelCaps}>PAYMENT STATUS</Text>
        <Text
          style={[
            styles.detailValue,
            isSuccess && styles.paymentTextSuccess,
            isProcessing && styles.paymentTextProcessing,
            isFailed && styles.paymentTextFailed,
          ]}
        >
          {isProcessing ? 'Processing' : isSuccess ? 'Success' : 'Failed'}
        </Text>
      </View>
    </View>
  );
});

const BookingConfirmedScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const {
    bookingId,
    bookingReference,
    serviceName,
    bookingDateYmd,
    timeSlot,
    modeLabel,
    otp,
    simulatePaymentFailure,
  } = route.params || {};

  const [paymentStatus, setPaymentStatus] = useState('processing');

  useEffect(() => {
    setPaymentStatus('processing');
    const t = setTimeout(() => {
      setPaymentStatus(simulatePaymentFailure ? 'failed' : 'success');
    }, PAYMENT_SIM_DELAY_MS);
    return () => clearTimeout(t);
  }, [simulatePaymentFailure]);

  const isPositiveOutcome = paymentStatus === 'processing' || paymentStatus === 'success';
  const otpDigits = useMemo(() => formatServiceOtpDisplay(otp), [otp]);

  const bookingIdDisplay = useMemo(() => {
    if (bookingReference) {
      return String(bookingReference).startsWith('#')
        ? String(bookingReference)
        : `#${bookingReference}`;
    }
    if (bookingId != null && String(bookingId).length) {
      return `#BK-${String(bookingId).slice(-8)}`;
    }
    return '—';
  }, [bookingReference, bookingId]);

  const dateTimeLine = useMemo(
    () => formatBookingDateTimeDisplay(bookingDateYmd, timeSlot),
    [bookingDateYmd, timeSlot],
  );

  const modeLine = useMemo(() => expandServiceModeLabel(modeLabel), [modeLabel]);

  const subtitle = useMemo(() => {
    const name = serviceName || 'your pooja';
    if (paymentStatus === 'failed') {
      return `We could not complete payment for ${name}. Please try again or use another payment method.`;
    }
    return `Your ${name} has been successfully scheduled. Divine blessings are on the way.`;
  }, [paymentStatus, serviceName]);

  const onGoToBooking = useCallback(() => {
    if (bookingId) {
      navigation.navigate(SCREEN_NAMES.tabs, {
        screen: SCREEN_NAMES.history,
        params: {
          screen: SCREEN_NAMES.bookingDetail,
          params: { bookingId: String(bookingId) },
        },
      });
    } else {
      navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.history });
    }
  }, [navigation, bookingId]);

  const onBackToHome = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.home });
  }, [navigation]);

  const onTryPaymentAgain = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const footerPad = Math.max(insets.bottom, hp(16));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <WatermarkLayer />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: footerPad + hp(24) },
        ]}
      >
        {paymentStatus === 'processing' ? (
          <View style={styles.topLoading}>
            <ActivityIndicator size="small" color={bookingTheme.primaryOrange} />
            <Text style={styles.topLoadingText}>Processing payment…</Text>
          </View>
        ) : (
          <View style={styles.topSpacer} />
        )}

        <View style={styles.heroIconWrap}>
          <View style={styles.heroIconGlow} />
          <View style={styles.heroIconCircle}>
            <Image source={Assets.poojaIcon} style={styles.heroIconImg} resizeMode="contain" />
          </View>
        </View>

        <Text style={styles.heroTitle}>
          {paymentStatus === 'failed' ? 'Payment unsuccessful' : 'Booking Confirmed!'}
        </Text>
        <Text style={styles.heroSubtitle}>{subtitle}</Text>

        {isPositiveOutcome ? (
          <View style={styles.otpCard}>
            <View style={styles.otpLeft}>
              <Text style={styles.otpCaps}>SERVICE OTP</Text>
              <Text style={styles.otpHint}>Share this with your Pandit Ji</Text>
            </View>
            <View style={styles.otpBox}>
              <Text style={styles.otpDigits}>{otpDigits || '— — — —'}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.detailsCard}>
          <Text style={styles.detailsHeading}>BOOKING DETAILS</Text>

          <DetailLine
            icon="ticket-confirmation"
            label="BOOKING ID"
            value={bookingIdDisplay}
          />
          <View style={styles.detailDivider} />
          <DetailLine
            icon="home-variant-outline"
            label="SERVICE NAME"
            value={serviceName || 'Pooja Service'}
          />
          <View style={styles.detailDivider} />
          <DetailLine
            icon="calendar-month-outline"
            label="DATE & TIME"
            value={dateTimeLine}
          />
          <View style={styles.detailDivider} />
          <DetailLine
            icon="map-marker-outline"
            label="SERVICE MODE"
            value={modeLine}
          />
          <View style={styles.detailDivider} />
          <PaymentStatusRow status={paymentStatus} />
        </View>

        {paymentStatus === 'failed' ? (
          <Pressable
            onPress={onTryPaymentAgain}
            style={({ pressed }) => [styles.retryBtn, pressed && styles.retryBtnPressed]}
          >
            <Text style={styles.retryBtnText}>Try payment again</Text>
          </Pressable>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <Pressable
          onPress={onGoToBooking}
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}
        >
          <Text style={styles.primaryBtnText}>Go to Booking</Text>
        </Pressable>
        <Pressable onPress={onBackToHome} hitSlop={12} style={styles.linkHit}>
          <Text style={styles.linkText}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default BookingConfirmedScreen;
