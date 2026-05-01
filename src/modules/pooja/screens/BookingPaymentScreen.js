import React, { useCallback, useMemo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';

const POLICY_LOREM = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
];

const MOCK_WALLET_AVAILABLE = 400;

const DetailRow = ({ icon, label, sublabel, value, valueBold, valueOrange }) => (
  <View style={styles.detailRow}>
    <View style={styles.iconCircle}>
      <MaterialCommunityIcons
        name={icon}
        size={fp(18)}
        color={bookingTheme.primaryOrange}
      />
    </View>
    <View style={styles.detailMid}>
      <Text style={styles.detailLabel}>{label}</Text>
      {sublabel ? <Text style={styles.detailSublabel}>{sublabel}</Text> : null}
    </View>
    <Text
      style={[
        styles.detailValue,
        valueBold && styles.detailValueBold,
        valueOrange && styles.detailValueOrange,
      ]}
    >
      {value}
    </Text>
  </View>
);

const BookingPaymentScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const {
    panditAssigned,
    panditUi,
    modeLabel,
    kitPrice,
    poojaPrice,
    bookingId,
    otp,
    bookingReference,
    serviceName,
    bookingDateYmd,
    timeSlot,
  } = route.params || {};

  const pooja = Number(poojaPrice || 0);
  const kit = Number(kitPrice || 0);
  const subtotal = pooja + kit;
  const walletApplied = Math.min(MOCK_WALLET_AVAILABLE, subtotal);
  const grandTotal = subtotal - walletApplied;

  const pandit = panditUi;

  const panditImage = useMemo(() => {
    if (pandit?.imageUri) {
      return { uri: pandit.imageUri };
    }
    return Assets.homeCard;
  }, [pandit?.imageUri]);

  const languagePills = useMemo(() => {
    const langs = (pandit?.languages || []).slice(0, 3);
    return langs.length ? langs : ['Hindi'];
  }, [pandit?.languages]);

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onPayNow = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.bookingConfirmed, {
      bookingId,
      bookingReference,
      serviceName,
      bookingDateYmd,
      timeSlot,
      modeLabel,
      otp,
      simulatePaymentFailure: false,
    });
  }, [
    navigation,
    bookingId,
    bookingReference,
    serviceName,
    bookingDateYmd,
    timeSlot,
    modeLabel,
    otp,
  ]);

  /** Dev-only: long-press “Pay now” to preview failed gateway state */
  const onPayNowLongPress = useCallback(() => {
    if (!__DEV__) {
      return;
    }
    navigation.navigate(SCREEN_NAMES.bookingConfirmed, {
      bookingId,
      bookingReference,
      serviceName,
      bookingDateYmd,
      timeSlot,
      modeLabel,
      otp,
      simulatePaymentFailure: true,
    });
  }, [
    navigation,
    bookingId,
    bookingReference,
    serviceName,
    bookingDateYmd,
    timeSlot,
    modeLabel,
    otp,
  ]);

  const footerPad = Math.max(insets.bottom, hp(12));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Booking confirmation"
        onBackPress={onBack}
        backgroundColor={bookingTheme.screenBg}
        accentColor={bookingTheme.primaryOrange}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: hp(100) + footerPad },
        ]}
      >
        <Text style={styles.sectionTitle}>Assigned Pandit</Text>
        {panditAssigned && pandit ? (
          <View style={styles.card}>
            <View style={styles.panditRow}>
              <View style={styles.photoWrap}>
                <Image source={panditImage} style={styles.photo} />
                <View style={styles.ratingBadge}>
                  <MaterialCommunityIcons name="star" size={fp(11)} color={colors.white} />
                  <Text style={styles.ratingText}>{pandit.rating}</Text>
                </View>
              </View>
              <View style={styles.panditBody}>
                <Text style={styles.panditName}>{pandit.name}</Text>
                <Text style={styles.panditExpert} numberOfLines={3}>
                  {pandit.expertise}
                </Text>
                <View style={styles.tagRow}>
                  {languagePills.map(lang => (
                    <View key={lang} style={styles.tag}>
                      <Text style={styles.tagText}>{lang}</Text>
                    </View>
                  ))}
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>{pandit.experienceYears} yrs</Text>
                  </View>
                </View>
              </View>
            </View>
            <Text style={styles.disclaimer}>
              EXPERT IN : by using this application you agree to the terms of service
              and privacy policy applicable to bookings and payments.
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            <View style={styles.pendingRow}>
              <View style={styles.infoIcon}>
                <Text style={styles.infoIconText}>i</Text>
              </View>
              <Text style={styles.pendingText}>A pandit will be assigned shortly.</Text>
            </View>
          </View>
        )}

        <Text style={[styles.sectionTitle, styles.sectionSpacer]}>Service Details</Text>
        <View style={styles.card}>
          <DetailRow
            icon="swap-horizontal"
            label="Pooja Mode"
            value={modeLabel || '-'}
          />
          <View style={styles.dash} />
          <DetailRow
            icon="hexagon-outline"
            label="Pooja Kit Price"
            value={`₹${kit.toLocaleString('en-IN')}`}
          />
          <View style={styles.dash} />
          <DetailRow
            icon="currency-inr"
            label="Pooja Price"
            value={`₹${pooja.toLocaleString('en-IN')}`}
          />
          <View style={styles.dash} />
          <DetailRow
            icon="wallet-outline"
            label="Jyostro Balance"
            sublabel={`Available: ₹${MOCK_WALLET_AVAILABLE.toLocaleString('en-IN')}`}
            value={`-₹${walletApplied.toLocaleString('en-IN')}`}
            valueOrange
          />
          <View style={styles.dash} />
          <DetailRow
            icon="receipt"
            label="Total"
            value={`₹${grandTotal.toLocaleString('en-IN')}`}
            valueBold
          />
        </View>

        <Text style={[styles.sectionTitle, styles.sectionSpacer]}>
          Cancellation & refund Policy
        </Text>
        <View style={styles.card}>
          {POLICY_LOREM.map((p, i) => (
            <Text key={i} style={[styles.policyPara, i > 0 && styles.policyParaGap]}>
              {p}
            </Text>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <Pressable
          onPress={onPayNow}
          onLongPress={onPayNowLongPress}
          delayLongPress={520}
          style={({ pressed }) => [styles.payBtn, pressed && styles.payBtnPressed]}
        >
          <Text style={styles.payBtnText}>Pay now</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBg,
  },
  scroll: {
    paddingHorizontal: wp(16),
    paddingTop: hp(8),
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
    marginBottom: hp(10),
  },
  sectionSpacer: {
    marginTop: hp(22),
  },
  card: {
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(14),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#F5D4B8',
    padding: wp(14),
  },
  panditRow: {
    flexDirection: 'row',
  },
  photoWrap: {
    marginRight: wp(12),
  },
  photo: {
    width: wp(72),
    height: wp(72),
    borderRadius: wp(10),
    backgroundColor: bookingTheme.borderLight,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -hp(4),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: bookingTheme.primaryOrange,
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
    borderRadius: wp(8),
  },
  ratingText: {
    fontFamily: fonts.bold,
    fontSize: fp(11),
    color: colors.white,
    marginLeft: wp(2),
  },
  panditBody: {
    flex: 1,
  },
  panditName: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  panditExpert: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(17),
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: hp(10),
  },
  tag: {
    backgroundColor: '#FFF0E5',
    paddingHorizontal: wp(8),
    paddingVertical: hp(4),
    borderRadius: wp(10),
    marginRight: wp(6),
    marginBottom: hp(6),
  },
  tagText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    color: bookingTheme.primaryOrange,
  },
  disclaimer: {
    marginTop: hp(12),
    fontFamily: fonts.regular,
    fontSize: fp(10),
    color: bookingTheme.muted,
    lineHeight: fp(14),
  },
  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: wp(36),
    height: wp(36),
    borderRadius: wp(18),
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(12),
  },
  infoIconText: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.primaryOrange,
  },
  pendingText: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.navy,
    lineHeight: fp(20),
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(10),
  },
  iconCircle: {
    width: wp(36),
    alignItems: 'center',
  },
  detailMid: {
    flex: 1,
    marginLeft: wp(4),
  },
  detailLabel: {
    fontFamily: fonts.medium,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  detailSublabel: {
    marginTop: hp(2),
    fontFamily: fonts.regular,
    fontSize: fp(11),
    color: bookingTheme.muted,
  },
  detailValue: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: bookingTheme.navy,
    marginLeft: wp(8),
    textAlign: 'right',
    maxWidth: '42%',
  },
  detailValueBold: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
  },
  detailValueOrange: {
    color: bookingTheme.primaryOrange,
  },
  dash: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: bookingTheme.borderLight,
    marginVertical: hp(2),
  },
  policyPara: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(18),
  },
  policyParaGap: {
    marginTop: hp(10),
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
  payBtn: {
    backgroundColor: bookingTheme.primaryOrange,
    borderRadius: wp(14),
    paddingVertical: hp(16),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(3) },
    shadowOpacity: 0.12,
    shadowRadius: wp(4),
    elevation: 4,
  },
  payBtnPressed: {
    opacity: 0.92,
  },
  payBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.white,
  },
});

export default BookingPaymentScreen;
