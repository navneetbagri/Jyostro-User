import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { ANUSANDHAN_VENUES } from '../../../data/venues';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const AnusandhanLocationScreen = ({ route, navigation }) => {
  const serviceId = route.params?.serviceId;
  const serviceData = route.params?.serviceData;
  const insets = useSafeAreaInsets();

  const [service, setService] = useState(serviceData || null);
  const [loadingService, setLoadingService] = useState(!serviceData);
  const [selectedVenueId, setSelectedVenueId] = useState(ANUSANDHAN_VENUES[0]?.id);

  useEffect(() => {
    let mounted = true;
    const loadService = async () => {
      if (serviceData) {
        setService(serviceData);
        setLoadingService(false);
        return;
      }
      if (!serviceId) {
        setService(null);
        setLoadingService(false);
        return;
      }
      setLoadingService(true);
      try {
        const response = await getRequest(`${endpoint.GET_POOJA_DETAILS}${serviceId}`);
        if (mounted) {
          setService(response?.data?.service || null);
        }
      } catch {
        if (mounted) {
          setService(null);
        }
      } finally {
        if (mounted) {
          setLoadingService(false);
        }
      }
    };
    loadService();
    return () => {
      mounted = false;
    };
  }, [serviceData, serviceId]);

  const selectedVenue = useMemo(
    () => ANUSANDHAN_VENUES.find(v => v.id === selectedVenueId),
    [selectedVenueId]
  );

  const onContinue = useCallback(() => {
    if (!service) {
      return;
    }
    navigation.navigate(SCREEN_NAMES.scheduleBooking, {
      serviceId: service.id,
      serviceData: service,
      flow: 'anusandhan',
      venueId: selectedVenueId,
    });
  }, [navigation, service, selectedVenueId]);

  const footerPad = Math.max(insets.bottom, hp(12));

  if (loadingService) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!service) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Text style={styles.error}>Service not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Anusandhan Location</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: hp(100) + footerPad },
        ]}
      >
        <ServiceSummaryCard service={service} />

        <Text style={styles.sectionLabel}>Select Venue</Text>
        {ANUSANDHAN_VENUES.map(venue => (
          <VenueCard
            key={venue.id}
            venue={venue}
            selected={selectedVenueId === venue.id}
            onSelect={() => setSelectedVenueId(venue.id)}
          />
        ))}

        {selectedVenue ? (
          <VenueDetailsBlock venue={selectedVenue} />
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <CustomButton
          title="Continue to Schedule"
          onPress={onContinue}
          buttonColor={colors.primary}
        />
      </View>
    </SafeAreaView>
  );
};

const ServiceSummaryCard = memo(({ service }) => (
  <View style={styles.summaryCard}>
    <View style={styles.summaryIconWrap}>
      <Text style={styles.summaryIcon}>📖</Text>
    </View>
    <View style={styles.summaryText}>
      <Text style={styles.summaryTitle}>{service.name || service.title}</Text>
      <Text style={styles.summarySub}>Traditional Vedic Ritual</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryPrice}>
          ₹{Number(service.base_price ?? service.salePrice ?? 0).toLocaleString('en-IN')}
        </Text>
        <View style={styles.summaryDivider} />
        <Text style={styles.summaryMeta}>
          Approx. {service.duration_label || service.duration || '-'}
        </Text>
      </View>
    </View>
  </View>
));

const VenueCard = memo(({ venue, selected, onSelect }) => (
  <Pressable
    onPress={onSelect}
    style={[styles.venueCard, selected && styles.venueCardSelected]}
  >
    <View style={styles.venueTop}>
      <View style={styles.venueTitleRow}>
        <Text style={styles.venueName}>{venue.name}</Text>
        {selected ? (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>SELECTED</Text>
          </View>
        ) : null}
      </View>
      <View style={[styles.radio, selected && styles.radioOn]}>
        {selected ? <View style={styles.radioInner} /> : null}
      </View>
    </View>
    <Text style={styles.venueAddress}>{venue.address}</Text>
    <View style={styles.venueMeta}>
      <Text style={styles.venueMetaText}>📍 {venue.distanceKm} km away</Text>
      <Text style={styles.venueMetaText}> ★ {venue.rating}</Text>
    </View>
  </Pressable>
));

const VenueDetailsBlock = memo(({ venue }) => (
  <View style={styles.detailsBlock}>
    <Text style={styles.detailsTitle}>Venue Details</Text>
    <Text style={styles.detailsDesc}>{venue.description}</Text>
    <Text style={styles.facilitiesTitle}>Facilities available:</Text>
    <View style={styles.facilitiesGrid}>
      {venue.facilities.map((f, i) => (
        <View key={i} style={styles.facilityItem}>
          <Text style={styles.facilityBullet}>•</Text>
          <Text style={styles.facilityLabel}>{f.label}</Text>
        </View>
      ))}
    </View>
  </View>
));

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
    fontSize: fp(18),
    color: bookingTheme.navy,
  },
  headerSpacer: { width: wp(36) },
  scroll: {
    paddingHorizontal: wp(16),
    paddingTop: hp(4),
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(14),
    padding: wp(14),
    marginBottom: hp(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(4),
    elevation: 3,
  },
  summaryIconWrap: {
    width: wp(48),
    height: wp(48),
    borderRadius: wp(12),
    backgroundColor: '#FFE8D8',
    borderWidth: 1,
    borderColor: bookingTheme.primaryOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIcon: { fontSize: fp(22) },
  summaryText: { flex: 1, marginLeft: wp(12) },
  summaryTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  summarySub: {
    marginTop: hp(4),
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(8),
  },
  summaryPrice: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.primaryOrange,
  },
  summaryDivider: {
    width: 1,
    height: hp(14),
    backgroundColor: bookingTheme.borderLight,
    marginHorizontal: wp(10),
  },
  summaryMeta: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  sectionLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
    marginBottom: hp(12),
  },
  venueCard: {
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(12),
    padding: wp(14),
    marginBottom: hp(12),
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.05,
    shadowRadius: wp(3),
    elevation: 2,
  },
  venueCardSelected: {
    borderColor: bookingTheme.primaryOrange,
    borderWidth: 1.5,
  },
  venueTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  venueTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: wp(8),
  },
  venueName: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.navy,
  },
  selectedBadge: {
    backgroundColor: '#FFF0E5',
    paddingHorizontal: wp(8),
    paddingVertical: hp(2),
    borderRadius: wp(6),
  },
  selectedBadgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(10),
    color: bookingTheme.primaryOrange,
  },
  radio: {
    width: wp(22),
    height: wp(22),
    borderRadius: wp(11),
    borderWidth: 2,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: {
    borderColor: bookingTheme.primaryOrange,
  },
  radioInner: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: bookingTheme.primaryOrange,
  },
  venueAddress: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(18),
  },
  venueMeta: {
    flexDirection: 'row',
    marginTop: hp(8),
    gap: wp(16),
  },
  venueMetaText: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  detailsBlock: {
    marginTop: hp(8),
    backgroundColor: bookingTheme.detailsBg,
    borderRadius: wp(12),
    padding: wp(14),
    marginBottom: hp(8),
  },
  detailsTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
    marginBottom: hp(8),
  },
  detailsDesc: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: bookingTheme.muted,
    lineHeight: fp(20),
  },
  facilitiesTitle: {
    marginTop: hp(14),
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: bookingTheme.navy,
    marginBottom: hp(8),
  },
  facilitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  facilityItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(6),
  },
  facilityBullet: {
    color: bookingTheme.primaryOrange,
    fontFamily: fonts.bold,
    marginRight: wp(6),
    fontSize: fp(14),
  },
  facilityLabel: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.navy,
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
  error: {
    textAlign: 'center',
    marginTop: hp(40),
    fontFamily: fonts.medium,
    color: bookingTheme.muted,
  },
  loadingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AnusandhanLocationScreen;
