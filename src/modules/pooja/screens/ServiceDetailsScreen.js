import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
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
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { LOCATION_TYPE, SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';
import CustomButton from '../../../components/CustomButton';
import Assets from '../../../Utils/Assets';

const ORANGE = colors.serviceDetailOrange;

const ServiceDetailsScreen = ({ route, navigation }) => {
  const serviceId = route.params?.serviceId;
  const insets = useSafeAreaInsets();

  const [locationType, setLocationType] = useState(LOCATION_TYPE.premises);
  const [service, setService] = useState(null);
  const [loadingService, setLoadingService] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let mounted = true;
    const loadServiceDetails = async () => {
      setLoadingService(true);
      setLoadError('');
      try {
        const response = await getRequest(`${endpoint.GET_POOJA_DETAILS}${serviceId}`);
        if (!mounted) {
          return;
        }
        setService(response?.data?.service || null);
      } catch (apiError) {
        if (!mounted) {
          return;
        }
        setLoadError(
          apiError?.message || 'Could not load service details. Please try again.',
        );
      } finally {
        if (mounted) {
          setLoadingService(false);
        }
      }
    };

    if (serviceId) {
      loadServiceDetails();
    } else {
      setLoadError('Invalid service id.');
      setLoadingService(false);
    }
    return () => {
      mounted = false;
    };
  }, [serviceId]);

  const displayPrice = useMemo(
    () => Number(service?.base_price || 0).toFixed(0),
    [service?.base_price],
  );

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const onSelectAddress = useCallback(() => {
    if (!service) {
      return;
    }
    if (locationType === LOCATION_TYPE.anusandhan) {
      navigation.navigate(SCREEN_NAMES.anusandhanLocation, {
        serviceId: service.id,
        serviceData: service,
      });
      return;
    }
    if (locationType === LOCATION_TYPE.online) {
      navigation.navigate(SCREEN_NAMES.onlinePoojaService, {
        serviceId: service.id,
        serviceData: service,
      });
      return;
    }
    navigation.navigate(SCREEN_NAMES.selectAddress, {
      serviceId: service.id,
      serviceData: service,
      locationType,
    });
  }, [navigation, service, locationType]);

  const rituals = useMemo(() => service?.rituals || [], [service?.rituals]);
  const durationLabel = useMemo(
    () => service?.duration_label || (service?.duration_minutes ? `${service.duration_minutes}m` : ''),
    [service?.duration_label, service?.duration_minutes],
  );
  const cleanDescription = useMemo(
    () => String(service?.description || '').replace(/<[^>]+>/g, '').trim(),
    [service?.description],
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
    () => Math.max(insets.bottom, hp(20)) + hp(12),
    [insets.bottom],
  );

  if (loadingService) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.empty}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!service) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{loadError || 'Service not found.'}</Text>
          <TouchableOpacity onPress={onBack} accessibilityRole="button">
            <Text style={styles.emptyLink}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Services Details"
        onBackPress={onBack}
        onProfilePress={goProfile}
        backgroundColor={colors.serviceScreenCream}
      />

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
          source={
            service?.service_image
              ? { uri: service.service_image }
              : Assets.homeCard
          }
          style={styles.hero}
          imageStyle={styles.heroImageStyle}
          resizeMode="cover"
        >
          <LinearGradient
            colors={[
              'transparent',
              'rgba(245,130,69,0.75)',
              'rgba(230,80,50,0.92)',
            ]}
            locations={[0.35, 0.72, 1]}
            style={styles.heroGradient}
          >
            <Text style={styles.heroHindi}>
              {service?.category?.name || service?.name}
            </Text>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.contentWrap}>
          <Text style={styles.serviceTitle}>{service.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.salePrice}>
              ₹{displayPrice}
            </Text>
            <Text style={styles.offText}>{durationLabel}</Text>
          </View>
          {cleanDescription ? (
            <Text style={styles.description}>{cleanDescription}</Text>
          ) : null}

          <Text style={styles.sectionTitle}>Ritual overview</Text>
          <View style={styles.overviewGrid}>
            {rituals.map(item => (
              <RitualItem
                key={item.id || item.title}
                title={item.title}
                description={item.description}
              />
            ))}
            {!rituals.length ? (
              <View style={styles.ritualEmpty}>
                <Text style={styles.ritualDesc}>Ritual details will be updated soon.</Text>
              </View>
            ) : null}
          </View>

          <DurationRow duration={durationLabel} />

          <InfoCard
            icon="home"
            title="User Premises"
            subtitle="Panditji visits your new home"
            selected={locationType === LOCATION_TYPE.premises}
            onPress={() => setLocationType(LOCATION_TYPE.premises)}
          />
          <InfoCard
            icon="temple-hindu"
            title="Anusandhan Location"
            subtitle="Performed at our sacred centers"
            selected={locationType === LOCATION_TYPE.anusandhan}
            onPress={() => setLocationType(LOCATION_TYPE.anusandhan)}
          />
          <InfoCard
            icon="video-outline"
            title="Online Service"
            subtitle="Live guided ritual via video call"
            selected={locationType === LOCATION_TYPE.online}
            onPress={() => setLocationType(LOCATION_TYPE.online)}
          />

          <Text style={styles.videoSectionTitle}>Watch Ritual Video</Text>
          <VideoPlaceholder />
{/* 
          <Pressable
            onPress={onSelectAddress}
            style={({ pressed }) => [
              styles.ctaBtn,
              pressed && styles.ctaBtnPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.ctaBtnText}>{ctaTitle.toUpperCase()}</Text>
          </Pressable> */}
          <CustomButton
          style={styles.ctaBtn}
          title={ctaTitle.toUpperCase()}
          onPress={onSelectAddress}
          buttonColor={colors.primary}
        />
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

const DurationRow = memo(({ duration }) => (
  <View style={styles.durationRow}>
    <MaterialCommunityIcons
      name="clock-outline"
      size={fp(20)}
      color={ORANGE}
      style={styles.durationIcon}
    />
    <View style={styles.durationTextWrap}>
      <Text>
        <Text style={styles.durationLabel}>Estimated duration </Text>
        <Text style={styles.durationHighlight}>({duration || '-'})</Text>
      </Text>
    </View>
  </View>
));

const VideoPlaceholder = memo(() => (
  <View style={styles.videoCard}>
    <View style={styles.videoPlayWrap}>
      <View style={styles.videoPlayCircle}>
        <MaterialCommunityIcons
          name="play"
          size={fp(36)}
          color={colors.white}
        />
      </View>
    </View>
    <View style={styles.videoChrome}>
      <View style={styles.videoProgressTrack}>
        <View style={styles.videoProgressFill} />
      </View>
      <View style={styles.videoChromeRow}>
        <Text style={styles.videoTime}>1:42 / 5:00</Text>
        <View style={styles.videoChromeIcons}>
          <MaterialCommunityIcons
            name="volume-high"
            size={fp(18)}
            color={colors.white}
          />
          <MaterialCommunityIcons
            name="fullscreen"
            size={fp(18)}
            color={colors.white}
            style={styles.videoIconSpaced}
          />
        </View>
      </View>
    </View>
  </View>
));

const InfoCard = memo(({ icon, title, subtitle, selected, onPress }) => (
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
    <View
      style={[
        styles.infoIconWrap,
        selected && styles.infoIconWrapSelected,
      ]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={fp(22)}
        color={selected ? colors.white : colors.textSecondary}
      />
    </View>
    <View style={styles.infoTextWrap}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoSubtitle}>{subtitle}</Text>
    </View>
  </Pressable>
));

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.serviceScreenCream,
  },
  scrollContent: {
    flexGrow: 1,
  },
  hero: {
    height: hp(228),
    marginHorizontal: wp(18),
    marginTop: hp(4),
    borderRadius: wp(16),
    overflow: 'hidden',
  },
  heroImageStyle: {
    borderRadius: wp(16),
  },
  heroGradient: {
    marginTop: 'auto',
    paddingHorizontal: wp(16),
    paddingVertical: hp(14),
    borderBottomLeftRadius: wp(16),
    borderBottomRightRadius: wp(16),
  },
  heroHindi: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(26),
    textAlign: 'center',
    lineHeight: fp(30),
  },
  contentWrap: {
    paddingHorizontal: wp(18),
    paddingTop: hp(14),
  },
  serviceTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: colors.black,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(6),
    flexWrap: 'wrap',
  },
  description: {
    marginTop: hp(10),
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(19),
  },
  originalPrice: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular,
    fontSize: fp(13),
    marginRight: wp(10),
  },
  salePrice: {
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(22),
    marginRight: wp(10),
  },
  offText: {
    color: ORANGE,
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
  },
  sectionTitle: {
    marginTop: hp(18),
    marginBottom: hp(10),
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(18),
  },
  overviewGrid: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.serviceRitualDash,
    borderRadius: wp(12),
    backgroundColor: colors.serviceRitualBoxBg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    overflow: 'hidden',
  },
  ritualCard: {
    width: '50%',
    paddingHorizontal: wp(12),
    paddingVertical: hp(12),
    borderColor: 'rgba(245,130,69,0.22)',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    minHeight: hp(88),
  },
  ritualEmpty: {
    width: '100%',
    paddingHorizontal: wp(12),
    paddingVertical: hp(14),
  },
  ritualTitle: {
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(14),
    marginBottom: hp(4),
  },
  ritualDesc: {
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(11),
    lineHeight: fp(15),
  },
  durationRow: {
    marginTop: hp(14),
    borderWidth: 1,
    borderColor: colors.serviceDurationBorder,
    borderRadius: wp(10),
    backgroundColor: colors.serviceDurationBg,
    minHeight: hp(48),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(14),
    paddingVertical: hp(10),
  },
  durationIcon: {
    marginRight: wp(10),
  },
  durationTextWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  durationLabel: {
    color: colors.black,
    fontFamily: fonts.medium,
    fontSize: fp(14),
  },
  durationHighlight: {
    color: ORANGE,
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
  },
  infoCard: {
    marginTop: hp(12),
    borderWidth: 1,
    borderColor: '#E8E0D0',
    borderRadius: wp(12),
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(14),
    paddingVertical: hp(14),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.06,
    shadowRadius: wp(3),
    elevation: 2,
  },
  infoCardPrimary: {
    borderColor: ORANGE,
    borderWidth: 2,
    backgroundColor: colors.serviceCardSelectedBg,
    shadowOpacity: 0,
    elevation: 0,
  },
  infoCardPressed: {
    opacity: 0.94,
  },
  infoIconWrap: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(10),
    backgroundColor: '#EEF1F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconWrapSelected: {
    backgroundColor: ORANGE,
  },
  infoTextWrap: {
    marginLeft: wp(12),
    flex: 1,
  },
  infoTitle: {
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(16),
  },
  infoSubtitle: {
    marginTop: hp(4),
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(18),
  },
  videoSectionTitle: {
    marginTop: hp(20),
    marginBottom: hp(10),
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fp(18),
  },
  videoCard: {
    borderRadius: wp(14),
    backgroundColor: colors.serviceVideoBg,
    overflow: 'hidden',
    minHeight: hp(200),
  },
  videoPlayWrap: {
    flex: 1,
    minHeight: hp(148),
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoPlayCircle: {
    width: wp(72),
    height: wp(72),
    borderRadius: wp(36),
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: wp(4),
  },
  videoChrome: {
    paddingHorizontal: wp(12),
    paddingBottom: hp(10),
    paddingTop: hp(6),
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  videoProgressTrack: {
    height: hp(4),
    borderRadius: hp(2),
    backgroundColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
  },
  videoProgressFill: {
    width: '32%',
    height: '100%',
    backgroundColor: ORANGE,
    borderRadius: hp(2),
  },
  videoChromeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: hp(8),
  },
  videoTime: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: fp(12),
  },
  videoChromeIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoIconSpaced: {
    marginLeft: wp(14),
  },
  ctaBtn: {
    marginTop: hp(22),
    marginBottom: hp(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtnPressed: {
    opacity: 0.9,
  },
  ctaBtnText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(14),
    letterSpacing: 0.8,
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
    color: ORANGE,
    fontSize: 15,
  },
});

export default ServiceDetailsScreen;
