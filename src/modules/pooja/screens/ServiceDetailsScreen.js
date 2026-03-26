import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

import CustomButton from '../../../components/CustomButton';
import { LOCATION_TYPE, SCREEN_NAMES } from '../../../constants';
import { getPoojaById } from '../../../data/poojaServices';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const ServiceDetailsScreen = ({ route, navigation }) => {
  const serviceId = route.params?.serviceId;
  const insets = useSafeAreaInsets();

  const [locationType, setLocationType] = useState(LOCATION_TYPE.premises);

  const service = useMemo(() => getPoojaById(serviceId), [serviceId]);

  const discountPct = useMemo(() => {
    if (!service?.price || service.price <= 0) {
      return 0;
    }
    return Math.round((1 - service.salePrice / service.price) * 100);
  }, [service]);

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onSelectAddress = useCallback(() => {
    if (!service) {
      return;
    }
    if (locationType === LOCATION_TYPE.anusandhan) {
      navigation.navigate(SCREEN_NAMES.anusandhanLocation, {
        serviceId: service.id,
      });
      return;
    }
    if (locationType === LOCATION_TYPE.online) {
      navigation.navigate(SCREEN_NAMES.onlinePoojaService, {
        serviceId: service.id,
      });
      return;
    }
    navigation.navigate(SCREEN_NAMES.selectAddress, {
      serviceId: service.id,
      locationType,
    });
  }, [navigation, service, locationType]);

  const ritualOverview = useMemo(
    () => service?.ritualOverview || [],
    [service?.ritualOverview]
  );

  const ctaTitle = useMemo(() => {
    if (locationType === LOCATION_TYPE.anusandhan) {
      return 'Continue to Venue';
    }
    if (locationType === LOCATION_TYPE.online) {
      return 'Continue to Online Setup';
    }
    return 'Select Address at next Step';
  }, [locationType]);

  const scrollBottomPad = useMemo(
    () => Math.max(insets.bottom, hp(16)) + hp(8),
    [insets.bottom]
  );

  if (!service) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Service not found.</Text>
          <TouchableOpacity onPress={onBack} accessibilityRole="button">
            <Text style={styles.emptyLink}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: scrollBottomPad },
        ]}
        bounces
        keyboardShouldPersistTaps="handled"
      >
        <ImageBackground
          source={service.image}
          style={styles.hero}
          imageStyle={styles.heroImageStyle}
          resizeMode="cover"
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={onBack}
            accessibilityRole="button"
            activeOpacity={0.8}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <LinearGradient
            colors={['transparent', 'rgba(235,72,72,0.85)', 'rgba(220,38,38,0.95)']}
            style={styles.heroGradient}
          >
            <Text style={styles.heroHindi}>{service.hindiTitle}</Text>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.contentWrap}>
          <Text style={styles.serviceTitle}>{service.title}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.originalPrice}>₹{service.price.toFixed(0)}</Text>
            <Text style={styles.salePrice}>₹{service.salePrice.toFixed(0)}</Text>
            <Text style={styles.offText}>{discountPct}% OFF</Text>
          </View>

          <Text style={styles.sectionTitle}>Ritual overview</Text>
          <View style={styles.overviewGrid}>
            {ritualOverview.map(item => (
              <RitualItem
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </View>

          <InfoPill title="Estimated duration" value={service.duration} highlight />

          <InfoCard
            title="User Premises"
            subtitle="panditji visits your home"
            selected={locationType === LOCATION_TYPE.premises}
            onPress={() => setLocationType(LOCATION_TYPE.premises)}
          />
          <InfoCard
            title="Anusandhan Location"
            subtitle="performed at our sacred centers"
            selected={locationType === LOCATION_TYPE.anusandhan}
            onPress={() => setLocationType(LOCATION_TYPE.anusandhan)}
          />
          <InfoCard
            title="Online Service"
            subtitle="Live guided ritual via video call"
            selected={locationType === LOCATION_TYPE.online}
            onPress={() => setLocationType(LOCATION_TYPE.online)}
          />

          <View style={styles.ctaWrap}>
            <CustomButton
              title={ctaTitle}
              onPress={onSelectAddress}
              buttonColor={colors.primary}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const RitualItem = memo(({ title, description }) => (
  <View style={styles.ritualCard}>
    <Text style={styles.ritualTitle}>{title}</Text>
    <Text style={styles.ritualDesc}>{description}</Text>
  </View>
));

const InfoPill = memo(({ title, value, highlight }) => (
  <View style={styles.pill}>
    <View style={styles.pillDot} />
    <Text style={styles.pillTitle}>{title}</Text>
    <Text style={[styles.pillValue, highlight && styles.pillValueHighlight]}>
      {value}
    </Text>
  </View>
));

const InfoCard = memo(({ title, subtitle, selected, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.infoCard,
      selected && styles.infoCardPrimary,
      pressed && styles.infoCardPressed,
    ]}
    accessibilityRole="button"
    accessibilityState={{ selected }}
  >
    <View style={[styles.infoIcon, selected && styles.infoIconPrimary]} />
    <View style={styles.infoTextWrap}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoSubtitle}>{subtitle}</Text>
    </View>
  </Pressable>
));

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primaryLight,
  },
  scrollContent: {
    flexGrow: 1,
  },
  hero: {
    height: hp(220),
    marginHorizontal: wp(10),
    marginTop: hp(10),
  },
  heroImageStyle: {
    borderRadius: wp(14),
  },
  backBtn: {
    position: 'absolute',
    top: hp(12),
    left: wp(12),
    width: wp(34),
    height: wp(34),
    borderRadius: wp(10),
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  backIcon: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(24),
    lineHeight: fp(24),
    marginTop: hp(-2),
  },
  heroGradient: {
    marginTop: 'auto',
    paddingHorizontal: wp(14),
    paddingVertical: hp(10),
    borderBottomLeftRadius: wp(14),
    borderBottomRightRadius: wp(14),
  },
  heroHindi: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(30),
    textAlign: 'center',
    lineHeight: fp(34),
  },
  contentWrap: {
    paddingHorizontal: wp(12),
    paddingTop: hp(10),
  },
  serviceTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: colors.black,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(4),
    flexWrap: 'wrap',
  },
  originalPrice: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular,
    fontSize: fp(12),
    marginRight: wp(8),
  },
  salePrice: {
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(22),
    marginRight: wp(8),
  },
  offText: {
    color: colors.primaryDark,
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
  },
  sectionTitle: {
    marginTop: hp(10),
    marginBottom: hp(8),
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(20),
  },
  overviewGrid: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#F4C65D',
    borderRadius: wp(10),
    backgroundColor: '#FFFDF7',
    flexDirection: 'row',
    flexWrap: 'wrap',
    overflow: 'hidden',
  },
  ritualCard: {
    width: '50%',
    paddingHorizontal: wp(10),
    paddingVertical: hp(10),
    borderColor: '#F5E7B3',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    minHeight: hp(92),
  },
  ritualTitle: {
    color: colors.black,
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    marginBottom: hp(3),
  },
  ritualDesc: {
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(11),
    lineHeight: fp(14),
  },
  pill: {
    marginTop: hp(10),
    borderWidth: 1,
    borderColor: '#E9DDC6',
    borderRadius: wp(8),
    backgroundColor: colors.surface,
    minHeight: hp(42),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(10),
  },
  pillDot: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: colors.primary,
    marginRight: wp(8),
  },
  pillTitle: {
    color: colors.black,
    fontFamily: fonts.medium,
    fontSize: fp(12),
    flex: 1,
  },
  pillValue: {
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(12),
  },
  pillValueHighlight: {
    color: colors.primaryDark,
    fontFamily: fonts.semiBold,
  },
  infoCard: {
    marginTop: hp(10),
    borderWidth: 1,
    borderColor: '#ECE5D5',
    borderRadius: wp(10),
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(12),
    paddingVertical: hp(12),
  },
  infoCardPrimary: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FFF9F4',
  },
  infoCardPressed: {
    opacity: 0.92,
  },
  infoIcon: {
    width: wp(24),
    height: wp(24),
    borderRadius: wp(6),
    backgroundColor: '#EDF2F7',
  },
  infoIconPrimary: {
    backgroundColor: '#FFE7D8',
  },
  infoTextWrap: {
    marginLeft: wp(10),
    flex: 1,
  },
  infoTitle: {
    color: colors.black,
    fontFamily: fonts.semiBold,
    fontSize: fp(16),
  },
  infoSubtitle: {
    marginTop: hp(2),
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(12),
  },
  ctaWrap: {
    marginTop: hp(20),
    marginBottom: hp(8),
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(16),
  },
  emptyText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: hp(12),
  },
  emptyLink: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
    fontSize: 15,
  },
});

export default ServiceDetailsScreen;
