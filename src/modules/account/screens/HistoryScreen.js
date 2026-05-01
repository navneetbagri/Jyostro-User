import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import SearchBar from '../../../components/SearchBar';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';
import { isCompletedStatus, statusToStep } from '../bookingStatus';

const DetailRow = ({ icon, label, value }) => (
  <View style={styles.detailRow}>
    <MaterialCommunityIcons
      name={icon}
      size={fp(16)}
      color={colors.bookingsAccent}
      style={styles.detailIcon}
    />
    <View style={styles.detailLabelContainer}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}> {value}</Text>
    </View>
  </View>
);

const formatSchedule = scheduledAt => {
  if (!scheduledAt) {
    return '-';
  }
  const date = new Date(scheduledAt);
  if (Number.isNaN(date.getTime())) {
    return String(scheduledAt);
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

const StatusBar = ({ step }) => {
  const labels = ['Verified', 'Started', 'Completed'];
  return (
    <View style={styles.statusRow}>
      {labels.map((label, i) => {
        const threshold = i + 1;
        const active = step >= threshold;
        return (
          <View key={label} style={styles.statusCol}>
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

const OtpDigits = ({ code }) => {
  const raw =
    code != null && String(code).length > 0
      ? String(code).replace(/\D/g, '').slice(0, 4)
      : '';
  const slots = [0, 1, 2, 3].map(i => raw[i] ?? '');
  return (
    <View style={styles.otpBox}>
      {slots.map((ch, i) => (
        <Text
          key={i}
          style={[styles.otpSlotChar, !ch && styles.otpSlotCharEmpty]}
        >
          {ch || '\u00a0'}
        </Text>
      ))}
    </View>
  );
};

const BookingCard = ({ item }) => {
  const normalizedStatus = String(item.status || '').toLowerCase();
  const isAwaitingPanditConfirmation =
    normalizedStatus.includes('awaiting_pandit_confirmation') ||
    normalizedStatus.includes('awaiting_assignment');
  const isCancelledStatus =
    normalizedStatus.includes('cancelled') || normalizedStatus.includes('canceled');
  const showStatusBadge = isAwaitingPanditConfirmation || isCancelledStatus;
  const step = statusToStep(item.status);
  /** OTP appears after verification through until the pooja is completed. */
  const showOtp =
    !showStatusBadge && step >= 1 && !isCompletedStatus(item.status);

  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Image source={item.thumbnail} style={styles.thumb} />
        <View style={styles.cardBody}>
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
                {item.statusLabel ||
                  (isCancelledStatus
                    ? 'Cancelled'
                    : 'Awaiting pandit confirmation')}
              </Text>
            </View>
          ) : (
            <StatusBar step={step} />
          )}
          <DetailRow
            icon="cog-outline"
            label="Service Name :"
            value={item.serviceName}
          />
          <DetailRow
            icon="calendar-outline"
            label="Date & Time :"
            value={item.dateTime}
          />
          <DetailRow
            icon="web"
            label="Service Mode :"
            value={item.serviceMode}
          />
          <DetailRow
            icon="map-marker-outline"
            label="Location :"
            value={item.locationLabel}
          />
          {showOtp ? (
            <View style={styles.otpBlock}>
              <View style={styles.otpLeft}>
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={fp(18)}
                  color={colors.bookingsAccent}
                />
                <Text style={styles.otpTitle}>OTP</Text>
              </View>
              <OtpDigits code={item.otp} />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const HistoryScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [apiError, setApiError] = useState('');

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const fetchBookings = useCallback(async ({ pullToRefresh = false } = {}) => {
    if (pullToRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      setApiError('');
      const response = await getRequest(endpoint.GET_BOOKINGS, {
        params: { per_page: 20, page: 1 },
      });
      const items = Array.isArray(response?.data?.items) ? response.data.items : [];
      const mappedBookings = items.map(item => ({
        id: String(item.id),
        bookingId: item.id,
        thumbnail: Assets.homeCard,
        serviceName: item?.service?.name || 'Pooja Service',
        dateTime: formatSchedule(item?.scheduled_at),
        serviceMode: String(item?.mode || '-'),
        status: item?.status || '',
        statusLabel: item?.status_label || '',
        otp: item?.otp || '',
        locationLabel:
          item?.location_label || item?.city || '-',
        city: item?.city || '',
        pandit: item?.pandit
          ? { name: item.pandit.name || 'Pandit' }
          : undefined,
      }));
      setBookings(mappedBookings);
    } catch (error) {
      setBookings([]);
      setApiError(error?.message || 'Failed to load bookings.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchBookings();
    }, [fetchBookings]),
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return bookings;
    }
    return bookings.filter(
      b =>
        b.serviceName.toLowerCase().includes(q) ||
        b.serviceMode.toLowerCase().includes(q) ||
        String(b.locationLabel || '')
          .toLowerCase()
          .includes(q)
    );
  }, [bookings, search]);

  const openBooking = useCallback(
    booking => {
      navigation.navigate(SCREEN_NAMES.bookingDetail, { booking });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item, index }) => (
      <View>
        <Pressable
          onPress={() => openBooking(item)}
          style={({ pressed }) => pressed && styles.cardPressed}
        >
          <BookingCard item={item} />
        </Pressable>
        {index < filtered.length - 1 ? (
          <View style={styles.dashRuleWrap}>
            <View style={styles.dashRule} />
          </View>
        ) : null}
      </View>
    ),
    [filtered.length, openBooking]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="My bookings"
        onMenuPress={openMenu}
        onProfilePress={goProfile}
        backgroundColor={colors.primaryLight}
      />
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search for pooja services"
        style={styles.searchBar}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={() => fetchBookings({ pullToRefresh: true })}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            {loading ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <Text style={styles.empty}>
                {search.trim()
                  ? 'No bookings match your search.'
                  : apiError || 'No bookings yet.'}
              </Text>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bookingsScreenBg,
  },
  searchBar: {
    marginHorizontal: hp(14),
    marginBottom: hp(10),
  },
  listContent: {
    paddingHorizontal: wp(14),
    paddingBottom: hp(100),
  },
  empty: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textSecondary,
  },
  emptyWrap: {
    marginTop: hp(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    paddingVertical: hp(14),
  },
  cardPressed: {
    opacity: 0.92,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  thumb: {
    width: wp(88),
    height: wp(88),
    borderRadius: wp(12),
    marginRight: wp(12),
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(10),
  },
  statusCol: {
    flex: 1,
    alignItems: 'center',
  },
  statusLabel: {
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    color: colors.black,
    marginBottom: hp(4),
  },
  statusLineBase: {
    width: '88%',
    borderRadius: wp(2),
  },
  statusLineActive: {
    height: hp(3),
    backgroundColor: colors.bookingsAccent,
  },
  statusLineInactive: {
    height: StyleSheet.hairlineWidth * 2,
    backgroundColor: colors.black,
    opacity: 0.35,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(8),
  },
  detailIcon: {
    marginRight: wp(6),
    marginTop: hp(1),
  },
  detailText: {
    flex: 1,
    fontSize: fp(12),
  },
  detailLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.black,
    fontWeight: 'bold',
  },
  detailLabelContainer:{
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailValue: {
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: colors.bookingsAccent,
  },
  otpBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  otpTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.black,
    fontWeight: 'bold',
    marginLeft: wp(6),
  },
  otpBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.profileInputBorder,
    borderRadius: wp(8),
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    // flexGrow: 0,
  },
  otpSlotChar: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: colors.black,
    width: wp(18),
    textAlign: 'center',
    fontWeight: 'medium'
  },
  otpSlotCharEmpty: {
    color: colors.textSecondary,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: wp(999),
    paddingHorizontal: wp(10),
    paddingVertical: hp(4),
    marginBottom: hp(10),
  },
  awaitingBadge: {
    backgroundColor: colors.bookingsAccent,
  },
  cancelledBadge: {
    backgroundColor: '#D64545',
  },
  statusBadgeText: {
    color: colors.white,
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
  },
  dashRuleWrap: {
    paddingVertical: hp(4),
  },
  dashRule: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.textSecondary,
    opacity: 0.35,
  },
});

export default HistoryScreen;
