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
import CustomTextInput from '../../../components/CustomTextInput';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';

const OnlinePoojaServiceScreen = ({ route, navigation }) => {
  const serviceId = route.params?.serviceId;
  const serviceData = route.params?.serviceData;
  const insets = useSafeAreaInsets();

  const [service, setService] = useState(serviceData || null);
  const [loadingService, setLoadingService] = useState(!serviceData);
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('example@poojaapp.com');
  const [platform] = useState('zoom');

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

  const onContinue = useCallback(() => {
    if (!service) {
      return;
    }
    navigation.navigate(SCREEN_NAMES.scheduleBooking, {
      serviceId: service.id,
      serviceData: service,
      flow: 'online',
      platform,
      phone,
      email,
    });
  }, [navigation, service, platform, phone, email]);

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
        <Text style={styles.headerTitle}>Online Pooja Service</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: hp(100) + footerPad },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <OnlineServiceSummary service={service} />

        <Text style={styles.capsLabel}>ONLINE SETUP INFO</Text>
        <View style={styles.setupCard}>
          <View style={styles.setupIconWrap}>
            <Text style={styles.setupIcon}>▶</Text>
          </View>
          <View style={styles.setupText}>
            <Text style={styles.setupBold}>Pandit will connect via video call</Text>
            <Text style={styles.setupSub}>
              Ensure a stable internet connection for an uninterrupted spiritual
              experience.
            </Text>
          </View>
        </View>

        <Text style={styles.capsLabel}>SELECT PLATFORM</Text>
        <View style={styles.platformRow}>
          <PlatformCard name="Zoom" selected />
        </View>

        <Text style={styles.capsLabel}>CONTACT DETAILS</Text>
        <CustomTextInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <CustomTextInput
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <View style={styles.noteRow}>
          <Text style={styles.noteIcon}>🕐</Text>
          <Text style={styles.noteText}>
            Note: Video call link will be shared 15 minutes before the scheduled
            time.
          </Text>
        </View>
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

const OnlineServiceSummary = memo(({ service }) => (
  <View style={styles.summaryCard}>
    <View style={styles.summaryIconWrap}>
      <Text style={styles.personIcon}>👤</Text>
    </View>
    <View style={styles.summaryText}>
      <Text style={styles.summaryTitle}>{service.name || service.title}</Text>
      <Text style={styles.summaryDuration}>
        Duration: {service.duration_label || service.duration || '-'}
      </Text>
      <Text style={styles.summaryPrice}>
        ₹{' '}
        {Number(service.base_price ?? service.salePrice ?? 0).toLocaleString('en-IN')}
      </Text>
    </View>
  </View>
));

const PlatformCard = memo(({ name, selected }) => (
  <View style={[styles.platformCard, selected && styles.platformCardOn]}>
    <View style={styles.zoomBadge}>
      <Text style={styles.zoomText}>Z</Text>
    </View>
    <Text style={styles.platformName}>{name}</Text>
  </View>
));

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBgAlt,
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
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  personIcon: { fontSize: fp(22) },
  summaryText: { flex: 1, marginLeft: wp(12) },
  summaryTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  summaryDuration: {
    marginTop: hp(4),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
  },
  summaryPrice: {
    marginTop: hp(8),
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: bookingTheme.primaryOrange,
  },
  capsLabel: {
    fontFamily: fonts.medium,
    fontSize: fp(11),
    letterSpacing: 0.8,
    color: bookingTheme.muted,
    marginBottom: hp(10),
    marginTop: hp(4),
  },
  setupCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: bookingTheme.primaryOrange,
    backgroundColor: '#FFF5EE',
    borderRadius: wp(12),
    padding: wp(12),
    marginBottom: hp(18),
  },
  setupIconWrap: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(22),
    backgroundColor: '#FFE0CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  setupIcon: {
    color: bookingTheme.primaryOrange,
    fontSize: fp(16),
    fontFamily: fonts.bold,
  },
  setupText: { flex: 1, marginLeft: wp(10) },
  setupBold: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  setupSub: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: bookingTheme.muted,
    lineHeight: fp(18),
  },
  platformRow: {
    flexDirection: 'row',
    marginBottom: hp(18),
  },
  platformCard: {
    width: wp(100),
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(12),
    padding: wp(12),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: bookingTheme.borderLight,
  },
  platformCardOn: {
    borderColor: bookingTheme.primaryOrange,
  },
  zoomBadge: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    backgroundColor: '#2D8CFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(6),
  },
  zoomText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(18),
  },
  platformName: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: bookingTheme.navy,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: hp(8),
    marginBottom: hp(8),
    paddingRight: wp(8),
  },
  noteIcon: {
    fontSize: fp(14),
    marginRight: wp(8),
    marginTop: hp(2),
  },
  noteText: {
    flex: 1,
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
    backgroundColor: bookingTheme.screenBgAlt,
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

export default OnlinePoojaServiceScreen;
