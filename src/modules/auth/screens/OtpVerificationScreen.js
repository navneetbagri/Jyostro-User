import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Image,
  ImageBackground,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import OtpDigitBoxes from '../../../components/OtpDigitBoxes';
import {
  markAuthenticatedAwaitingLocation,
  markFullyAuthenticatedUser,
  saveAuthToken,
} from '../authStorage';
import { setAuthState } from '../../../redux/slices/authSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';
import endpoint from '../../../constants/endpoint';
import { getRequest, postRequest } from '../../../Services/apiService';

const TIMER_START_SEC = 56;

const formatMmSs = totalSec => {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const OtpVerificationScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { phoneNumber, countryCode = '+91', expiresInSeconds = TIMER_START_SEC } =
    route.params || {};
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(
    Math.max(0, Number(expiresInSeconds) || TIMER_START_SEC),
  );
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const topSectionHeight = Math.round(height * 0.38);

  const otpTrimmed = useMemo(() => otpInput.replace(/\D/g, ''), [otpInput]);
  const canVerify = otpTrimmed.length === 6;

  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }
    const id = setInterval(() => {
      setSecondsLeft(s => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
    
  }, [secondsLeft]);

  const onVerify = useCallback(async () => {
    setError('');
    Keyboard.dismiss();
    if (!canVerify) {
      setError('Please enter the 6-digit OTP.');
      return;
    }
    setVerifying(true);
    try {
      const verifyResponse = await postRequest(endpoint.VERIFY_OTP, {
        country_code: countryCode,
        phone: phoneNumber,
        app: 'customer',
        otp: otpTrimmed,
      });

      const token = verifyResponse?.data?.token || '';
      const isRegistered = Boolean(verifyResponse?.data?.is_registered);
      if (!token) {
        throw new Error('Token missing in verify OTP response.');
      }
      await saveAuthToken(token);

      // Token is now attached in axios interceptor for authenticated endpoints.
      try {
        await getRequest(endpoint.GET_PROFILE);
      } catch {
        // Keep login flow resilient even if profile API is temporarily failing.
      }

      if (isRegistered) {
        await markFullyAuthenticatedUser(phoneNumber);
        dispatch(
          setAuthState({
            isAuthenticated: true,
            hasCompletedOnboarding: true,
            phoneNumber: phoneNumber || '',
            token,
          }),
        );
      } else {
        await markAuthenticatedAwaitingLocation(phoneNumber);
        dispatch(
          setAuthState({
            isAuthenticated: true,
            hasCompletedOnboarding: false,
            phoneNumber: phoneNumber || '',
            token,
          }),
        );
        navigation.replace('LocationPermission');
      }
    } catch (apiError) {
      setError(apiError?.message || 'Incorrect OTP. Please try again.');
    } finally {
      setVerifying(false);
    }
  }, [canVerify, countryCode, dispatch, navigation, otpTrimmed, phoneNumber]);

  const onResend = useCallback(() => {
    if (resending) {
      return;
    }
    setResending(true);
    postRequest(endpoint.SEND_OTP, {
      country_code: countryCode,
      phone: phoneNumber,
      app: 'customer',
    })
      .then(response => {
        setOtpInput('');
        setError('');
        setSecondsLeft(
          Math.max(0, Number(response?.data?.expires_in_seconds) || TIMER_START_SEC),
        );
      })
      .catch(apiError => {
        setError(apiError?.message || 'Failed to resend OTP. Please try again.');
      })
      .finally(() => {
        setResending(false);
      });
  }, [countryCode, phoneNumber, resending]);

  const onChangeNumber = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.root}>
        <ImageBackground
          source={Assets.splashBackground}
          style={[styles.topSection, { minHeight: topSectionHeight }]}
          imageStyle={styles.topBgImage}
          resizeMode="cover"
        >
          <View style={styles.topInner}>
            <Image
              source={Assets.homeCard}
              style={styles.heroImage}
              resizeMode="contain"
            />
            <Text style={styles.heroTitle}>OTP Verification</Text>
          </View>
        </ImageBackground>

        <View
          style={[
            styles.orangePanel,
            { paddingBottom: Math.max(insets.bottom, hp(16)) },
          ]}
        >
          <Text style={styles.panelTitle}>OTP Verification</Text>
          <Text style={styles.panelSubtitle}>
            A 6 digit code has been sent to your number
          </Text>

          <Text style={styles.timer}>{formatMmSs(secondsLeft)}</Text>

          <View style={styles.otpWrap}>
            <OtpDigitBoxes value={otpInput} onChange={setOtpInput} length={6} />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            onPress={onVerify}
            disabled={!canVerify || verifying}
            style={({ pressed }) => [
              styles.verifyBtn,
              (!canVerify || verifying) && styles.verifyBtnDisabled,
              pressed && canVerify && !verifying && styles.verifyBtnPressed,
            ]}
          >
            <Text style={styles.verifyBtnText}>
              {verifying ? 'Verifying...' : 'Verify OTP'}
            </Text>
          </Pressable>

          <Text style={styles.resendRow}>
            If you didn&apos;t receive a code!{' '}
            <Text style={styles.resendLink} onPress={onResend}>
              {resending ? 'Resending...' : 'Resend'}
            </Text>
          </Text>

          <Pressable
            onPress={onChangeNumber}
            style={({ pressed }) => [
              styles.changeBtn,
              pressed && styles.changeBtnPressed,
            ]}
          >
            <View style={styles.changeIconSlot}>
              <MaterialCommunityIcons
                name="cellphone"
                size={fp(22)}
                color={colors.white}
              />
            </View>
            <Text style={styles.changeBtnText}>Change Mobile Number</Text>
            <View style={styles.changeIconSlot} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    // backgroundColor: colors.loginPanel,
  },
  root: {
    flex: 1,
  },
  topSection: {
    width: '100%',
    justifyContent: 'flex-end',
    paddingBottom: hp(12),
  },
  topBgImage: {
    opacity: 0.5,
  },
  topInner: {
    alignItems: 'center',
    paddingHorizontal: wp(20),
  },
  heroImage: {
    width: wp(200),
    height: hp(180),
    maxHeight: hp(200),
  },
  heroTitle: {
    marginTop: hp(8),
    fontFamily: fonts.onboardingSerif,
    fontSize: fp(28),
    fontWeight: '700',
    color: colors.loginHeroTitle,
    letterSpacing: fp(-0.5),
  },
  orangePanel: {
    flex: 1,
    backgroundColor: colors.loginPanel,
    borderTopLeftRadius: wp(32),
    borderTopRightRadius: wp(32),
    marginTop: hp(-12),
    paddingHorizontal: wp(20),
    paddingTop: hp(24),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(-2) },
    shadowOpacity: 0.12,
    shadowRadius: wp(8),
    elevation: 8,
  },
  panelTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: colors.white,
  },
  panelSubtitle: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.white,
    opacity: 0.95,
    lineHeight: fp(20),
  },
  timer: {
    marginTop: hp(20),
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: colors.white,
    letterSpacing: 2,
  },
  otpWrap: {
    marginTop: hp(20),
  },
  error: {
    marginTop: hp(12),
    textAlign: 'center',
    color: colors.errorOnDarkPanel,
    fontFamily: fonts.medium,
    fontSize: fp(13),
  },
  verifyBtn: {
    marginTop: hp(22),
    backgroundColor: colors.loginOtpYellow,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.15,
    shadowRadius: wp(4),
    elevation: 4,
  },
  verifyBtnDisabled: {
    opacity: 0.55,
  },
  verifyBtnPressed: {
    opacity: 0.92,
  },
  verifyBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.textPrimary,
  },
  resendRow: {
    marginTop: hp(18),
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.white,
  },
  resendLink: {
    color: colors.loginTermsHighlight,
    fontFamily: fonts.semiBold,
  },
  changeBtn: {
    marginTop: hp(20),
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.white,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    paddingHorizontal: wp(8),
    backgroundColor: 'transparent',
  },
  changeBtnPressed: {
    backgroundColor: colors.overlayWhite12,
  },
  changeIconSlot: {
    width: wp(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeBtnText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.white,
    textAlign: 'center',
  },
});

export default OtpVerificationScreen;
