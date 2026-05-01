import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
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
import { getRequest, postRequest, withPathParam } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';

import TogglePills from '../components/TogglePills';
import KitItemGrid from '../components/KitItemGrid';
import CostBreakdown from '../components/CostBreakdown';
import LookingForPanditModal from '../components/LookingForPanditModal';
import {
  apiModeFromFlow,
  buildCreateBookingPayload,
  formatBookingDateYmd,
  isBookingDateInPast,
  modeDisplayLabel,
  normalizeBookingCreateResponse,
  normalizePanditForUi,
  resolveAddressIdForBooking,
} from '../bookingApi';

const INCLUDE_OPTIONS = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
];

const KIT_TYPE_OPTIONS = [
  { id: 'inbuilt', label: 'Inbuilt' },
  { id: 'custom', label: 'Customization' },
];

const PoojaKitSelectionScreen = ({ route, navigation }) => {
  const {
    serviceId,
    serviceData,
    date,
    timeSlot,
    flow = 'premises',
    addressId,
    venueId,
  } = route.params || {};
  const insets = useSafeAreaInsets();

  const [service, setService] = useState(serviceData || null);
  const [loadingService, setLoadingService] = useState(!serviceData);

  const [includeKit, setIncludeKit] = useState('yes');
  const [kitType, setKitType] = useState('inbuilt');
  const [kitItems, setKitItems] = useState([]);
  const [loadingKits, setLoadingKits] = useState(false);
  const [kitsError, setKitsError] = useState('');
  /** Snapshot of kit rows from last successful GET_POOJA_KITS — used to reset Inbuilt view */
  const originalKitItemsRef = useRef([]);
  const [panditSheetVisible, setPanditSheetVisible] = useState(false);
  const [panditSheetSubmitting, setPanditSheetSubmitting] = useState(false);
  const [panditSheetError, setPanditSheetError] = useState('');

  const bookingDateYmd = useMemo(() => formatBookingDateYmd(date), [date]);
  const modeLabelForUi = useMemo(
    () => modeDisplayLabel(apiModeFromFlow(flow)),
    [flow],
  );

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

  useEffect(() => {
    let mounted = true;
    const loadKits = async () => {
      const targetServiceId = service?.id || serviceId;
      if (!targetServiceId) {
        originalKitItemsRef.current = [];
        setKitItems([]);
        return;
      }
      setLoadingKits(true);
      setKitsError('');
      try {
        const response = await getRequest(
          withPathParam(endpoint.GET_POOJA_KITS, 'service_id', targetServiceId),
        );
        const source =
          (Array.isArray(response?.data?.items) && response.data.items) ||
          (Array.isArray(response?.data?.kit_items) && response.data.kit_items) ||
          (Array.isArray(response?.data) && response.data) ||
          [];
        const mapped = source
          .map(item => ({
            id: String(item?.id),
            name: String(item?.name || 'Kit Item'),
            description: String(item?.description || ''),
            imageUri: item?.image || '',
            image: item?.image ? { uri: item.image } : '',
            price: Number(item?.price || 0),
            quantity: Number(item?.quantity || 0),
            effective_quantity: Number(
              item?.effective_quantity ?? item?.quantity ?? 0,
            ),
            line_total: Number(
              item?.line_total ??
                Number(item?.price || 0) *
                  Number(item?.effective_quantity ?? item?.quantity ?? 0),
            ),
            is_mandatory: Boolean(item?.is_mandatory),
            item_type: String(item?.item_type || ''),
            sort_order: Number(item?.sort_order || 0),
          }))
          .sort((a, b) => a.sort_order - b.sort_order);
        if (mounted) {
          originalKitItemsRef.current = mapped.map(row => ({ ...row }));
          setKitItems(mapped);
        }
      } catch (error) {
        if (mounted) {
          originalKitItemsRef.current = [];
          setKitItems([]);
          setKitsError(error?.message || 'Unable to load kit items.');
        }
      } finally {
        if (mounted) {
          setLoadingKits(false);
        }
      }
    };
    loadKits();
    return () => {
      mounted = false;
    };
  }, [service?.id, serviceId]);

  const onRemoveItem = useCallback(id => {
    setKitItems(prev =>
      prev.filter(item => item.id !== id || item.is_mandatory),
    );
  }, []);

  const onSelectKitType = useCallback(nextType => {
    setKitType(nextType);
    if (nextType === 'inbuilt' && originalKitItemsRef.current.length > 0) {
      setKitItems(originalKitItemsRef.current.map(row => ({ ...row })));
    }
  }, []);

  const onViewItemDetails = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.customizeKit, {
      editable: kitType === 'custom',
      serviceId: service?.id || serviceId,
      initialKitItems: kitItems,
    });
  }, [navigation, kitItems, kitType, service?.id, serviceId]);

  const serviceCost = Number(service?.base_price ?? service?.salePrice ?? 2499);
  const isKitIncluded = includeKit === 'yes';
  const kitCost = useMemo(
    () =>
      kitItems.reduce(
        (sum, item) =>
          sum +
          (item.line_total ||
            Number(item.price || 0) * Number(item.effective_quantity || 0)),
        0,
      ),
    [kitItems],
  );
  const totalKitCount = useMemo(
    () =>
      kitItems.reduce(
        (sum, item) => sum + Number(item.effective_quantity || item.quantity || 0),
        0,
      ),
    [kitItems],
  );

  const footerPad = Math.max(insets.bottom, hp(12));

  const closePanditSheet = useCallback(() => {
    if (panditSheetSubmitting) {
      return;
    }
    setPanditSheetVisible(false);
    setPanditSheetError('');
  }, [panditSheetSubmitting]);

  const onConfirmBooking = useCallback(async () => {
    const targetServiceId = service?.id || serviceId;
    const slot = String(timeSlot || '').trim();
    if (!targetServiceId) {
      Alert.alert('Booking', 'Missing service.');
      return;
    }
    if (!bookingDateYmd || isBookingDateInPast(bookingDateYmd)) {
      Alert.alert('Booking', 'Please choose a valid date (today or later).');
      return;
    }
    if (!slot) {
      Alert.alert('Booking', 'Please select a time slot.');
      return;
    }
    const mode = apiModeFromFlow(flow);
    const resolvedAddr = resolveAddressIdForBooking(flow, addressId, venueId);
    if (
      (mode === 'home' || mode === 'anusandhan') &&
      (resolvedAddr == null || !Number.isFinite(resolvedAddr))
    ) {
      Alert.alert(
        'Booking',
        'Address is required for this booking mode. Go back and select an address or venue.',
      );
      return;
    }

    setPanditSheetError('');
    setPanditSheetVisible(true);
    setPanditSheetSubmitting(true);
    try {
      const payload = buildCreateBookingPayload({
        serviceId: targetServiceId,
        flow,
        bookingDateYmd,
        timeSlot: slot,
        addressId,
        venueId,
        kitSelected: isKitIncluded,
        kitItems: isKitIncluded ? kitItems : [],
      });
      const raw = await postRequest(endpoint.GET_BOOKINGS, payload);
      const { pandit_assigned, pandit, bookingId, otp, bookingReference } =
        normalizeBookingCreateResponse(raw);
      const panditUi = normalizePanditForUi(pandit);

      setPanditSheetSubmitting(false);
      setPanditSheetVisible(false);

      navigation.replace(SCREEN_NAMES.bookingPayment, {
        panditAssigned: pandit_assigned,
        panditUi,
        modeLabel: modeLabelForUi,
        kitPrice: isKitIncluded ? kitCost : 0,
        poojaPrice: serviceCost,
        bookingId,
        otp,
        bookingReference,
        serviceName: service?.name || service?.title || 'Pooja Service',
        bookingDateYmd,
        timeSlot: slot,
      });
    } catch (err) {
      setPanditSheetSubmitting(false);
      setPanditSheetError(err?.message || 'Booking failed. Please try again.');
    }
  }, [
    addressId,
    bookingDateYmd,
    flow,
    isKitIncluded,
    kitCost,
    kitItems,
    modeLabelForUi,
    navigation,
    service,
    serviceCost,
    serviceId,
    timeSlot,
    venueId,
  ]);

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
        <Text style={styles.headerTitle}>Pooja Kit Selection</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: hp(100) + footerPad },
        ]}
      >
        <ServiceSummary service={service} />

        <Text style={styles.capsLabel}>INCLUDE POOJA KIT?</Text>
        <TogglePills
          options={INCLUDE_OPTIONS}
          selectedId={includeKit}
          onSelect={setIncludeKit}
        />

        {isKitIncluded && (
          <>
            <Text style={[styles.capsLabel, styles.sectionGap]}>
              CHOOSE KIT TYPE
            </Text>
            <TogglePills
              options={KIT_TYPE_OPTIONS}
              selectedId={kitType}
              onSelect={onSelectKitType}
            />

            <View style={styles.itemsHeader}>
              <Text style={styles.sectionTitle}>Included Items</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{totalKitCount} Qty</Text>
              </View>
            </View>

            {loadingKits ? (
              <View style={styles.loadingWrapInline}>
                <ActivityIndicator color={colors.primary} />
              </View>
            ) : kitsError ? (
              <Text style={styles.errorText}>{kitsError}</Text>
            ) : (
              <KitItemGrid
                items={kitItems}
                onRemove={kitType === 'custom' ? onRemoveItem : undefined}
              />
            )}

            <Pressable onPress={onViewItemDetails} style={styles.detailLink}>
              <Text style={styles.detailLinkText}>View Item Details →</Text>
            </Pressable>
          </>
        )}

        <CostBreakdown
          serviceCost={serviceCost}
          kitCost={kitCost}
          includeKit={isKitIncluded}
        />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <CustomButton
          title="Confirm Booking"
          onPress={onConfirmBooking}
          buttonColor={colors.primary}
        />
      </View>

      <LookingForPanditModal
        visible={panditSheetVisible}
        submitting={panditSheetSubmitting}
        errorMessage={panditSheetError}
        modeLabel={modeLabelForUi}
        totalKitCost={isKitIncluded ? kitCost : 0}
        totalPrice={isKitIncluded ? serviceCost + kitCost : serviceCost}
        onRequestClose={closePanditSheet}
      />
    </SafeAreaView>
  );
};

const ServiceSummary = memo(({ service }) => (
  <View style={styles.summaryCard}>
    <Image
      source={service?.service_image ? { uri: service.service_image } : service.image || Assets.homeCard}
      style={styles.summaryImage}
      resizeMode="cover"
    />
    <View style={styles.summaryText}>
      <Text style={styles.summaryTitle}>{service.name || service.title}</Text>
      <View style={styles.durationRow}>
        <Text style={styles.durationIcon}>⏱</Text>
        <Text style={styles.durationLabel}>
          {(service.duration_label || service.duration || '-') + ' duration'}
        </Text>
      </View>
      <Text style={styles.summaryPrice}>
        ₹{Number(service.base_price ?? service.salePrice ?? 0).toLocaleString('en-IN')}
      </Text>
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
    fontSize: fp(17),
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
    padding: wp(12),
    marginBottom: hp(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(4),
    elevation: 3,
  },
  summaryImage: {
    width: wp(70),
    height: wp(70),
    borderRadius: wp(12),
    backgroundColor: '#F5F0E0',
  },
  summaryText: {
    flex: 1,
    marginLeft: wp(12),
    justifyContent: 'center',
  },
  summaryTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(4),
  },
  durationIcon: {
    fontSize: fp(12),
    marginRight: wp(4),
  },
  durationLabel: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  summaryPrice: {
    marginTop: hp(6),
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: bookingTheme.primaryOrange,
  },
  capsLabel: {
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    letterSpacing: 0.5,
    color: bookingTheme.navy,
    marginBottom: hp(10),
  },
  sectionGap: {
    marginTop: hp(18),
  },
  itemsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(20),
    marginBottom: hp(14),
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  countBadge: {
    backgroundColor: '#FFF0E5',
    paddingHorizontal: wp(10),
    paddingVertical: hp(4),
    borderRadius: wp(10),
  },
  countText: {
    fontFamily: fonts.bold,
    fontSize: fp(11),
    color: bookingTheme.primaryOrange,
  },
  detailLink: {
    alignSelf: 'center',
    marginBottom: hp(12),
    paddingVertical: hp(8),
    paddingHorizontal: wp(16),
    backgroundColor: '#FFF0E5',
    borderRadius: wp(20),
  },
  detailLinkText: {
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: bookingTheme.primaryOrange,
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
  errorText: {
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.danger,
    marginBottom: hp(8),
  },
  loadingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingWrapInline: {
    marginVertical: hp(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PoojaKitSelectionScreen;
