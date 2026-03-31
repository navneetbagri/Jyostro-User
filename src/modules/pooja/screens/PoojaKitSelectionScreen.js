import React, { memo, useCallback, useMemo, useState } from 'react';
import {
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
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import { getPoojaById } from '../../../data/poojaServices';
import { POOJA_KIT_ITEMS, KIT_COST } from '../../../data/poojaKitItems';

import TogglePills from '../components/TogglePills';
import KitItemGrid from '../components/KitItemGrid';
import CostBreakdown from '../components/CostBreakdown';

const INCLUDE_OPTIONS = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
];

const KIT_TYPE_OPTIONS = [
  { id: 'inbuilt', label: 'Inbuilt' },
  { id: 'custom', label: 'Customization' },
];

const PoojaKitSelectionScreen = ({ route, navigation }) => {
  const { serviceId } = route.params || {};
  const insets = useSafeAreaInsets();

  const service = useMemo(() => getPoojaById(serviceId), [serviceId]);

  const [includeKit, setIncludeKit] = useState('yes');
  const [kitType, setKitType] = useState('inbuilt');
  const [kitItems, setKitItems] = useState(POOJA_KIT_ITEMS);

  const onRemoveItem = useCallback(id => {
    setKitItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const onViewItemDetails = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.customizeKit, {
      editable: kitType === 'custom',
    });
  }, [navigation, kitType]);

  const serviceCost = service?.salePrice ?? 2499;
  const isKitIncluded = includeKit === 'yes';

  const footerPad = Math.max(insets.bottom, hp(12));

  const onConfirmBooking = useCallback(() => {
    // TODO: wire to payment / confirmation API
  }, []);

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
              onSelect={setKitType}
            />

            <View style={styles.itemsHeader}>
              <Text style={styles.sectionTitle}>Included Items</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{kitItems.length} Items</Text>
              </View>
            </View>

            <KitItemGrid
              items={kitItems}
              onRemove={kitType === 'custom' ? onRemoveItem : undefined}
            />

            <Pressable onPress={onViewItemDetails} style={styles.detailLink}>
              <Text style={styles.detailLinkText}>View Item Details →</Text>
            </Pressable>
          </>
        )}

        <CostBreakdown
          serviceCost={serviceCost}
          kitCost={KIT_COST}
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
    </SafeAreaView>
  );
};

const ServiceSummary = memo(({ service }) => (
  <View style={styles.summaryCard}>
    <Image
      source={service.image}
      style={styles.summaryImage}
      resizeMode="cover"
    />
    <View style={styles.summaryText}>
      <Text style={styles.summaryTitle}>{service.title}</Text>
      <View style={styles.durationRow}>
        <Text style={styles.durationIcon}>⏱</Text>
        <Text style={styles.durationLabel}>{service.duration} duration</Text>
      </View>
      <Text style={styles.summaryPrice}>
        ₹{service.salePrice.toLocaleString('en-IN')}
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
});

export default PoojaKitSelectionScreen;
