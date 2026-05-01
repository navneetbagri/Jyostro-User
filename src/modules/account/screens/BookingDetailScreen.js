import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest, postRequest } from '../../../Services/apiService';
import {
  canCancelBooking,
  isCompletedStatus,
  statusToStep,
} from '../bookingStatus';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';

const PLACEHOLDER_DESC =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';

const DEFAULT_PANDIT = {
  name: 'Pandit Ram Sharma',
  image: Assets.homeCard,
  tagline: 'Numerology, Planetary Transit',
  expertiseItems: 'Karmkand, Grahparvesh Puja, Bhagawat Katha',
  languages: 'English, Hindi',
  experienceYears: 8,
  rating: 5,
};

const formatDateTime = value => {
  if (!value) {
    return '-';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-IN', { month: 'short' });
  const year = date.getFullYear();
  const time = date.toLocaleString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${day} ${month} ${year}, ${time}`;
};

const DetailLine = ({ label, value, valueOrange = true }) => (
  <View style={styles.detailLine}>
    <Text style={styles.detailLineLabel}>{label}</Text>
    <Text
      style={[
        styles.detailLineValue,
        valueOrange ? styles.detailLineValueOrange : null,
      ]}
      numberOfLines={2}
    >
      {value}
    </Text>
  </View>
);

const StatusStepper = ({ step }) => {
  const labels = ['Verified', 'Started', 'Completed'];
  return (
    <View style={styles.statusRow}>
      {labels.map((label, i) => {
        const threshold = i + 1;
        const active = step >= threshold;
        return (
          <View key={label} style={styles.statusSegment}>
            <Text style={styles.statusLabel}>{label}</Text>
            <View
              style={[
                styles.statusLineBase,
                active ? styles.statusLineActive : styles.statusLineInactive,
              ]}
            />
          </View>
        );
      })}
    </View>
  );
};

const BookingDetailScreen = ({ navigation, route }) => {
  const raw = route.params?.booking;
  const bookingId = route.params?.bookingId || raw?.bookingId || raw?.id;
  const [bookingDetail, setBookingDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchBookingDetail = async () => {
      if (!bookingId) {
        setLoadError('Booking id is missing.');
        setLoading(false);
        return;
      }
      setLoading(true);
      setLoadError('');
      try {
        const response = await getRequest(
          `${endpoint.GET_BOOKING_DETAILS}`.replace('{{booking_id}}', String(bookingId)),
        );
        if (!mounted) {
          return;
        }
        setBookingDetail(response?.data || null);
      } catch (error) {
        if (!mounted) {
          return;
        }
        setLoadError(error?.message || 'Failed to load booking detail.');
        setBookingDetail(null);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchBookingDetail();
    return () => {
      mounted = false;
    };
  }, [bookingId]);

  const booking = useMemo(() => {
    if (bookingDetail && typeof bookingDetail === 'object') {
      return {
        id: bookingDetail.id,
        thumbnail: raw?.thumbnail ?? Assets.homeCard,
        serviceName: bookingDetail?.service?.name ?? raw?.serviceName ?? 'Pooja Service',
        dateTime: formatDateTime(bookingDetail?.scheduled_at) || raw?.dateTime || '-',
        serviceMode: bookingDetail?.mode ?? raw?.serviceMode ?? '-',
        status: bookingDetail?.status ?? raw?.status ?? '',
        statusLabel: bookingDetail?.status_label ?? '',
        otp: bookingDetail?.otp != null ? String(bookingDetail.otp) : raw?.otp || '',
        locationLabel:
          bookingDetail?.location_label ?? bookingDetail?.city ?? raw?.locationLabel ?? '-',
        city: bookingDetail?.city ?? raw?.city ?? '',
        description:
          bookingDetail?.customer_notes || raw?.description || PLACEHOLDER_DESC,
        logs: Array.isArray(bookingDetail?.logs) ? bookingDetail.logs : [],
        pandit:
          bookingDetail?.pandit && (bookingDetail.pandit.id || bookingDetail.pandit.name)
            ? {
                name: bookingDetail.pandit.name || DEFAULT_PANDIT.name,
                image: Assets.homeCard,
                tagline: DEFAULT_PANDIT.tagline,
                expertiseItems: DEFAULT_PANDIT.expertiseItems,
                languages: DEFAULT_PANDIT.languages,
                experienceYears: DEFAULT_PANDIT.experienceYears,
                rating: DEFAULT_PANDIT.rating,
              }
            : null,
      };
    }

    if (raw && typeof raw === 'object') {
      return {
        thumbnail: raw.thumbnail ?? Assets.homeCard,
        serviceName: raw.serviceName ?? 'Ganesh Sthapana',
        dateTime: raw.dateTime ?? '9:00 AM - 9:30 AM',
        serviceMode: raw.serviceMode ?? 'Anusandhan',
        status: raw.status ?? 'verified',
        statusLabel: raw.statusLabel ?? '',
        otp: raw.otp != null ? String(raw.otp) : '4534',
        locationLabel: raw.locationLabel ?? '-',
        city: raw.city ?? '',
        description: raw.description ?? PLACEHOLDER_DESC,
        pandit: raw.pandit ?? DEFAULT_PANDIT,
        logs: [],
      };
    }
    return {
      thumbnail: Assets.homeCard,
      serviceName: 'Ganesh Sthapana',
      dateTime: '9:00 AM - 9:30 AM',
      serviceMode: 'Anusandhan',
      status: 'verified',
      statusLabel: '',
      otp: '4534',
      locationLabel: '-',
      city: '',
      description: PLACEHOLDER_DESC,
      pandit: DEFAULT_PANDIT,
      logs: [],
    };
  }, [bookingDetail, raw]);

  const step = statusToStep(booking.status);
  const normalizedStatus = String(booking.status || '').toLowerCase();
  const isAwaitingPanditConfirmation =
    normalizedStatus.includes('awaiting_pandit_confirmation') ||
    normalizedStatus.includes('awaiting_assignment');
  const isCancelledStatus =
    normalizedStatus.includes('cancelled') || normalizedStatus.includes('canceled');
  const showStatusBadge = isAwaitingPanditConfirmation || isCancelledStatus;
  const hasPanditAssigned = Boolean(booking?.pandit?.name);
  const showCancelBooking =
    !showStatusBadge && canCancelBooking(booking.status);
  const otpDigits = String(booking.otp || '').replace(/\D/g, '').slice(0, 4);
  const otpDisplay = otpDigits.length > 0 ? otpDigits : '—';

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const confirmCancelBooking = useCallback(async () => {
    if (!bookingId || cancelling) {
      return;
    }
    setCancelling(true);
    try {
      await postRequest(
        `${endpoint.CANCEL_BOOKING}`.replace('{{booking_id}}', String(bookingId)),
        {},
      );
      Alert.alert('Booking cancelled', 'Your booking has been cancelled.', [
        {
          text: 'OK',
          onPress: () => {
            // Return to History list; HistoryScreen refetches on focus.
            if (navigation.canGoBack()) {
              navigation.popToTop();
            } else {
              navigation.navigate(SCREEN_NAMES.tabs, {
                screen: SCREEN_NAMES.history,
              });
            }
          },
        },
      ]);
    } catch (error) {
      Alert.alert(
        'Cancel booking',
        error?.message || 'Could not cancel booking. Please try again.',
      );
    } finally {
      setCancelling(false);
    }
  }, [bookingId, cancelling, navigation]);

  const onCancelBooking = useCallback(() => {
    Alert.alert(
      'Cancel booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes, cancel', style: 'destructive', onPress: confirmCancelBooking },
      ],
    );
  }, [confirmCancelBooking]);

  const onContactSupport = useCallback(() => {
    Alert.alert('Contact support', 'Support channels will be available soon.');
  }, []);

  const p = booking.pandit;

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <CustomHeader
          title="Booking Detail"
          onBackPress={goBack}
          onProfilePress={goProfile}
          backgroundColor={colors.bookingDetailScreenBg}
        />
        <View style={styles.loadingWrap}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (loadError && !bookingDetail && !raw) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <CustomHeader
          title="Booking Detail"
          onBackPress={goBack}
          onProfilePress={goProfile}
          backgroundColor={colors.bookingDetailScreenBg}
        />
        <View style={styles.loadingWrap}>
          <Text style={styles.errorText}>{loadError}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Booking Detail"
        onBackPress={goBack}
        onProfilePress={goProfile}
        backgroundColor={colors.bookingDetailScreenBg}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Image source={booking.thumbnail} style={styles.heroImage} />
          <Text style={styles.serviceTitle}>{booking.serviceName}</Text>
          {showStatusBadge ? (
            <View
              style={[
                styles.statusBadge,
                isCancelledStatus
                  ? styles.cancelledBadge
                  : styles.awaitingBadge,
              ]}
            >
              <Text style={styles.statusBadgeText}>
                {booking.statusLabel ||
                  (isCancelledStatus
                    ? 'Cancelled'
                    : 'Awaiting pandit confirmation')}
              </Text>
            </View>
          ) : null}
          <DetailLine label="Date & Time :" value={booking.dateTime} />
          <DetailLine label="Service Mode :" value={booking.serviceMode} />
          <DetailLine label="Location :" value={booking.locationLabel} />
          {!isCompletedStatus(booking.status) ? (
            <DetailLine label="OTP :" value={otpDisplay} />
          ) : null}
          {!showStatusBadge ? (
            <View style={styles.stepperWrap}>
              <StatusStepper step={step} />
            </View>
          ) : null}
          <Text style={styles.description}>{booking.description}</Text>
        </View>

        {!isAwaitingPanditConfirmation && hasPanditAssigned ? (
          <>
            <Text style={styles.sectionHeading}>Assigned Pandit</Text>
            <View style={styles.panditCard}>
              <View style={styles.panditPhotoWrap}>
                <Image source={p.image} style={styles.panditPhoto} />
                <View style={styles.ratingBadge}>
                  <MaterialCommunityIcons
                    name="star"
                    size={fp(12)}
                    color={colors.white}
                  />
                  <Text style={[styles.ratingBadgeText, styles.ratingBadgeTextSpaced]}>
                    {p.rating}
                  </Text>
                </View>
              </View>
              <View style={styles.panditBody}>
                <Text style={styles.panditName}>{p.name}</Text>
                <Text style={styles.panditTagline}>{p.tagline}</Text>
                <Text style={styles.panditExpert} numberOfLines={3}>
                  <Text style={styles.panditExpertLead}>Expert: </Text>
                  <Text style={styles.panditExpertRest}>{p.expertiseItems}</Text>
                </Text>
                <View style={styles.panditFooter}>
                  <Text style={styles.panditFooterOrange}>{p.languages}</Text>
                  <Text style={styles.panditFooterOrange}>{p.experienceYears} yrs</Text>
                </View>
              </View>
            </View>
          </>
        ) : null}

        {isAwaitingPanditConfirmation ? (
          <View style={styles.awaitingCard}>
            <Text style={styles.awaitingCardTitle}>Pandit Assignment In Progress</Text>
            <Text style={styles.awaitingCardText}>
              We are waiting for pandit confirmation. Assigned pandit details will
              appear once confirmed.
            </Text>
          </View>
        ) : null}

        {showCancelBooking ? (
          <Pressable
            style={({ pressed }) => [
              styles.actionBtn,
              cancelling && styles.actionBtnDisabled,
              pressed && styles.actionBtnPressed,
            ]}
            onPress={onCancelBooking}
            disabled={cancelling}
          >
            <Text style={styles.actionBtnText}>
              {cancelling ? 'Cancelling...' : 'Cancel Booking'}
            </Text>
          </Pressable>
        ) : null}
        <Pressable
          style={({ pressed }) => [
            styles.actionBtn,
            showCancelBooking ? styles.actionBtnSecondarySpacing : null,
            pressed && styles.actionBtnPressed,
          ]}
          onPress={onContactSupport}
        >
          <Text style={styles.actionBtnText}>Contact Support</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bookingDetailScreenBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(10),
    paddingBottom: hp(110),
  },
  loadingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(16),
  },
  errorText: {
    fontFamily: fonts.medium,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: fp(14),
  },
  heroCard: {
    backgroundColor: colors.white,
    borderRadius: wp(16),
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    paddingBottom: hp(14),
    marginBottom: hp(20),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(2) },
        shadowOpacity: 0.08,
        shadowRadius: wp(6),
      },
      android: { elevation: 3 },
    }),
  },
  heroImage: {
    width: '100%',
    height: hp(180),
    resizeMode: 'cover',
    borderTopLeftRadius: wp(16),
    borderTopRightRadius: wp(16),
  },
  serviceTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: colors.black,
    marginTop: hp(14),
    marginBottom: hp(12),
    paddingHorizontal: wp(14),
  },
  statusBadge: {
    marginTop: hp(-4),
    marginBottom: hp(10),
    alignSelf: 'flex-start',
    marginHorizontal: wp(14),
    borderRadius: wp(999),
    paddingVertical: hp(4),
    paddingHorizontal: wp(10),
  },
  awaitingBadge: {
    backgroundColor: colors.bookingDetailOrange,
  },
  cancelledBadge: {
    backgroundColor: '#D64545',
  },
  statusBadgeText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    color: colors.white,
  },
  detailLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: wp(14),
    marginBottom: hp(10),
  },
  detailLineLabel: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: colors.black,
    flexShrink: 0,
    marginRight: wp(8),
  },
  detailLineValue: {
    flex: 1,
    textAlign: 'right',
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: colors.black,
  },
  detailLineValueOrange: {
    color: colors.bookingDetailOrange,
  },
  stepperWrap: {
    paddingHorizontal: wp(10),
    marginTop: hp(6),
    marginBottom: hp(4),
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  statusSegment: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    marginRight: wp(12),
    marginBottom: hp(4),
  },
  statusLabel: {
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    color: colors.black,
    marginBottom: hp(5),
  },
  statusLineBase: {
    // alignSelf: 'stretch',
    borderRadius: wp(2),
    width: wp(95),
  },
  statusLineActive: {
    height: hp(4),
    backgroundColor: colors.bookingDetailOrange,
  },
  statusLineInactive: {
    height: hp(2),
    backgroundColor: colors.black,
    opacity: 0.55,
  },
  description: {
    marginTop: hp(10),
    paddingHorizontal: wp(14),
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(20),
    color: colors.textSecondary,
  },
  sectionHeading: {
    marginTop: hp(22),
    marginBottom: hp(10),
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: colors.black,
  },
  panditCard: {
    flexDirection: 'row',
    backgroundColor: colors.bookingPanditCardBg,
    borderRadius: wp(16),
    borderWidth: 1.5,
    borderColor: colors.bookingDetailOrange,
    padding: wp(12),
    marginBottom: hp(22),
  },
  awaitingCard: {
    marginBottom: hp(22),
    backgroundColor: colors.white,
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    padding: wp(12),
    marginTop: hp(20),
  },
  awaitingCardTitle: {
    fontFamily: fonts.bold,
    color: colors.black,
    fontSize: fp(14),
  },
  awaitingCardText: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    fontSize: fp(12),
    lineHeight: fp(18),
  },
  panditPhotoWrap: {
    position: 'relative',
    width: wp(88),
    alignItems: 'center',
    marginRight: wp(12),
    marginBottom: hp(8),
  },
  panditPhoto: {
    width: wp(88),
    height: wp(88),
    borderRadius: wp(44),
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -hp(6),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.bookingDetailOrange,
    paddingHorizontal: wp(8),
    paddingVertical: hp(3),
    borderRadius: wp(20),
  },
  ratingBadgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.white,
  },
  ratingBadgeTextSpaced: {
    marginLeft: wp(3),
  },
  panditBody: {
    flex: 1,
    minWidth: 0,
    paddingTop: hp(4),
  },
  panditName: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
  },
  panditTagline: {
    marginTop: hp(4),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: colors.textSecondary,
  },
  panditExpert: {
    marginTop: hp(8),
    fontSize: fp(12),
    lineHeight: fp(18),
  },
  panditExpertLead: {
    fontFamily: fonts.bold,
    color: colors.bookingDetailOrange,
  },
  panditExpertRest: {
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  panditFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(12),
  },
  panditFooterOrange: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: colors.bookingDetailOrange,
  },
  actionBtn: {
    backgroundColor: colors.bookingDetailOrange,
    borderRadius: wp(14),
    paddingVertical: hp(14),
    marginBottom: hp(12),
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(2) },
        shadowOpacity: 0.12,
        shadowRadius: wp(4),
      },
      android: { elevation: 4 },
    }),
  },
  actionBtnSecondarySpacing: {
    marginTop: hp(12),
  },
  actionBtnPressed: {
    opacity: 0.9,
  },
  actionBtnDisabled: {
    opacity: 0.65,
  },
  actionBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.white,
  },
});

export default BookingDetailScreen;
