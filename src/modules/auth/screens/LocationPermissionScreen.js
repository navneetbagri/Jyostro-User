import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  requestLocationPermissionAndPosition,
  reverseGeocodeLatLng,
} from '../locationOnboarding';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';

const LocationPermissionScreen = ({ navigation }) => {
  const [busy, setBusy] = useState(false);

  const onAllow = useCallback(async () => {
    if (busy) {
      return;
    }
    setBusy(true);
    try {
      const pos = await requestLocationPermissionAndPosition();
      const { latitude, longitude } = pos.coords;
      const geo = await reverseGeocodeLatLng(latitude, longitude);
      console.log('geo', geo);
      navigation.navigate('ManualAddressOnboarding', {
        prefill: geo.prefill,
        formattedSummary: geo.formattedSummary,
        fromGps: true,
      });
    } catch (e) {
      const denied = e?.code === 'DENIED' || /denied/i.test(String(e?.message));
      Alert.alert(
        denied ? 'Permission needed' : 'Could not get location',
        denied
          ? 'Enable location access in settings, or enter your address manually.'
          : 'Check your connection and try again, or enter your address manually.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Enter manually',
            onPress: () => navigation.navigate('ManualAddressOnboarding'),
          },
        ],
      );
    } finally {
      setBusy(false);
    }
  }, [busy, navigation]);

  const onManual = useCallback(() => {
    navigation.navigate('ManualAddressOnboarding');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ImageBackground
        source={Assets.splashBackground}
        style={styles.bg}
        resizeMode="cover"
        imageStyle={styles.bgImage}
      >
        <View style={styles.center}>
          <View style={styles.card}>
            <View style={styles.blobWrap}>
              <View style={styles.blob} />
              <Image
                source={Assets.locationPin}
                style={styles.pin}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.title}>Location</Text>
            <Text style={styles.body}>
              Jyostro wants to access your location to show services near you and
              pre-fill your address.
            </Text>

            <Pressable
              onPress={onAllow}
              disabled={busy}
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && !busy && styles.primaryBtnPressed,
                busy && styles.primaryBtnDisabled,
              ]}
            >
              {busy ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.primaryBtnText}>Allow</Text>
              )}
            </Pressable>

            <Pressable
              onPress={onManual}
              disabled={busy}
              style={({ pressed }) => [
                styles.outlineBtn,
                pressed && styles.outlineBtnPressed,
              ]}
            >
              <Text style={styles.outlineBtnText}>Enter address manually</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  bg: {
    flex: 1,
  },
  bgImage: {
    opacity: 0.5,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(24),
  },
  card: {
    width: '100%',
    maxWidth: wp(360),
    backgroundColor: colors.white,
    borderRadius: wp(24),
    paddingHorizontal: wp(22),
    paddingVertical: hp(28),
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(4) },
    shadowOpacity: 0.08,
    shadowRadius: wp(12),
    elevation: 4,
  },
  blobWrap: {
    width: wp(120),
    height: hp(100),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(8),
  },
  blob: {
    position: 'absolute',
    width: wp(100),
    height: hp(72),
    borderRadius: wp(50),
    backgroundColor: '#C8E6C9',
    opacity: 0.85,
    transform: [{ scaleX: 1.15 }],
  },
  pin: {
    width: wp(72),
    height: hp(72),
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: colors.textPrimary,
    marginTop: hp(4),
  },
  body: {
    marginTop: hp(12),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fp(20),
  },
  primaryBtn: {
    marginTop: hp(24),
    width: '100%',
    backgroundColor: colors.loginPanel,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.9,
  },
  primaryBtnDisabled: {
    opacity: 0.7,
  },
  primaryBtnText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.white,
  },
  outlineBtn: {
    marginTop: hp(12),
    width: '100%',
    borderWidth: 1.5,
    borderColor: colors.loginPanel,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  outlineBtnPressed: {
    backgroundColor: colors.primaryLight,
  },
  outlineBtnText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.loginPanel,
  },
});

export default LocationPermissionScreen;
