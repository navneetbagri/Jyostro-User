import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import CustomButton from '../../../components/CustomButton';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import { normalizeProfileAddresses } from '../../account/addressUtils';
import { setUserAddresses } from '../../../redux/slices/authSlice';

const formatAddressLines = addr => {
  const line1 = addr.line1 || addr.address_line1;
  const line2 = addr.line2 || addr.address_line2;
  const pin = addr.pin || addr.pincode;
  const parts = [line1, line2, `${addr.city || ''} ${pin || ''}`.trim()].filter(Boolean);
  return parts.join('\n');
};

const formatAddressOneLine = addr => {
  const parts = [
    addr.line1 || addr.address_line1,
    addr.line2 || addr.address_line2,
    addr.city,
    addr.pin || addr.pincode,
  ].filter(Boolean);
  return parts.join(', ');
};

/**
 * User premises flow — pick a saved address or add a new one.
 * Receives: serviceId, locationType from ServiceDetailsScreen.
 */
const SelectAddressScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const serviceId = route.params?.serviceId;
  const serviceData = route.params?.serviceData;
  const insets = useSafeAreaInsets();

  const [service, setService] = useState(serviceData || null);
  const addresses = useSelector(state => state.auth.addresses || []);
  const [selectedId, setSelectedId] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        if (!serviceData && serviceId) {
          try {
            const serviceResponse = await getRequest(
              `${endpoint.GET_POOJA_DETAILS}${serviceId}`,
            );
            if (active) {
              setService(serviceResponse?.data?.service || null);
            }
          } catch {
            if (active) {
              setService(null);
            }
          }
        } else if (active) {
          setService(serviceData || null);
        }

        try {
          const profileResponse = await getRequest(endpoint.GET_PROFILE);
          if (active) {
            dispatch(setUserAddresses(normalizeProfileAddresses(profileResponse)));
          }
        } catch {
          // Keep existing cached addresses from Redux.
        }
      })();
      return () => {
        active = false;
      };
    }, [dispatch, serviceData, serviceId]),
  );

  useEffect(() => {
    setSelectedId(prev => {
      if (prev && addresses.some(a => a.id === prev)) {
        return prev;
      }
      return addresses[0]?.id ?? null;
    });
  }, [addresses]);

  const selectedAddress = useMemo(
    () => addresses.find(a => a.id === selectedId),
    [addresses, selectedId],
  );

  const onAddNew = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.addAddress);
  }, [navigation]);

  const onContinue = useCallback(() => {
    if (!service || !selectedId) {
      return;
    }
    navigation.navigate(SCREEN_NAMES.scheduleBooking, {
      serviceId: service.id,
      serviceData: service,
      flow: 'premises',
      addressId: selectedId,
    });
  }, [navigation, service, selectedId]);

  const footerPad = Math.max(insets.bottom, hp(12));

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
        <Text style={styles.headerTitle}>Select Address</Text>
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

        <Text style={styles.sectionLabel}>Select Address</Text>

        {addresses.length === 0 ? (
          <Text style={styles.emptyText}>
            No saved addresses yet. Add one to continue.
          </Text>
        ) : (
          addresses.map(addr => (
            <AddressCard
              key={addr.id}
              address={addr}
              selected={selectedId === addr.id}
              onSelect={() => setSelectedId(addr.id)}
            />
          ))
        )}

        <Pressable onPress={onAddNew} style={styles.addNewBtn}>
          <Text style={styles.addNewIcon}>+</Text>
          <Text style={styles.addNewText}>Add new address</Text>
        </Pressable>

        {selectedAddress ? (
          <AddressDetailsBlock address={selectedAddress} />
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <CustomButton
          title="Continue to Schedule"
          onPress={onContinue}
          buttonColor={colors.primary}
          disabled={!selectedId}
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
          ₹
          {Number(
            service.base_price ?? service.salePrice ?? 0,
          ).toLocaleString('en-IN')}
        </Text>
        <View style={styles.summaryDivider} />
        <Text style={styles.summaryMeta}>
          Approx. {service.duration_label || service.duration || '-'}
        </Text>
      </View>
    </View>
  </View>
));

const AddressCard = memo(({ address, selected, onSelect }) => (
  <Pressable
    onPress={onSelect}
    style={[styles.addrCard, selected && styles.addrCardSelected]}
  >
    <View style={styles.addrTop}>
      <View style={styles.addrTitleRow}>
        <Text style={styles.addrLabel}>{address.label || address.title || 'Saved'}</Text>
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
    <Text style={styles.addrLine}>{formatAddressOneLine(address)}</Text>
    {address.phone ? (
      <Text style={styles.addrMeta}>📞 {address.phone}</Text>
    ) : null}
  </Pressable>
));

const AddressDetailsBlock = memo(({ address }) => (
  <View style={styles.detailsBlock}>
    <Text style={styles.detailsTitle}>Address details</Text>
    <Text style={styles.detailsDesc}>{formatAddressLines(address)}</Text>
    {address.phone ? (
      <Text style={styles.detailsPhone}>Contact: {address.phone}</Text>
    ) : null}
    <Text style={styles.detailsNote}>
      Pandit will visit this location on the scheduled date. Ensure someone is
      available to receive them.
    </Text>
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
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: bookingTheme.muted,
    marginBottom: hp(12),
    lineHeight: fp(20),
  },
  addrCard: {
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
  addrCardSelected: {
    borderColor: bookingTheme.primaryOrange,
    borderWidth: 1.5,
  },
  addrTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addrTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: wp(8),
  },
  addrLabel: {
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
  addrLine: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(18),
  },
  addrMeta: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  addNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(12),
    paddingVertical: hp(4),
    marginBottom: hp(16),
    borderWidth: 1.5,
    borderColor: bookingTheme.primaryOrange,
  },
  addNewIcon: {
    fontSize: fp(22),
    color: bookingTheme.primaryOrange,
    fontFamily: fonts.bold,
    marginRight: wp(8),
    marginTop: hp(-2),
  },
  addNewText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: bookingTheme.primaryOrange,
  },
  detailsBlock: {
    marginTop: hp(4),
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
  detailsPhone: {
    marginTop: hp(10),
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: bookingTheme.navy,
  },
  detailsNote: {
    marginTop: hp(12),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(18),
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
});

export default SelectAddressScreen;
