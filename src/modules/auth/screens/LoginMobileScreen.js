import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';
import endpoint from '../../../constants/endpoint';
import { postRequest } from '../../../Services/apiService';

const LoginMobileScreen = ({ navigation }) => {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);

  const topSectionHeight = Math.round(height * 0.42);

  const trimmedPhone = useMemo(
    () => phoneNumber.replace(/\D/g, ''),
    [phoneNumber],
  );
  const canSendOtp = trimmedPhone.length >= 10;

  const onSendOtp = () => {
    setError('');
    if (!canSendOtp) {
      setError('Please enter a valid mobile number.');
      return;
    }
    setSendingOtp(true);
    postRequest(endpoint.SEND_OTP, {
      country_code: '+91',
      phone: trimmedPhone,
      app: 'customer',
    })
      .then(response => {
        navigation.navigate('OtpVerification', {
          phoneNumber: trimmedPhone,
          countryCode: '+91',
          expiresInSeconds: response?.data?.expires_in_seconds || 0,
        });
      })
      .catch(apiError => {
        setError(apiError?.message || 'Failed to send OTP. Please try again.');
      })
      .finally(() => {
        setSendingOtp(false);
      });
  };

  const onEmailContinue = () => {
    Alert.alert(
      'Continue with email',
      'Email sign-in will be available in a future update.',
    );
  };

  const onTerms = () => {
    Linking.openURL('https://example.com/terms').catch(() => {});
  };

  const onPrivacy = () => {
    Linking.openURL('https://example.com/privacy').catch(() => {});
  };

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
            <Text style={styles.loginTitle}>Login</Text>
          </View>
        </ImageBackground>

        <View
          style={[
            styles.orangePanel,
            { paddingBottom: Math.max(insets.bottom, hp(16)) },
          ]}
        >
          <Text style={styles.hiWelcome}>Hi Welcome!</Text>
          <Text style={styles.submitHint}>Submit your Mobile number</Text>

          <View style={styles.lineWithLabel}>
            <View style={styles.lineFlex} />
            <Text style={styles.lineLabel}>Log in or Sign up</Text>
            <View style={styles.lineFlex} />
          </View>

          <View style={styles.phoneRow}>
            <View style={styles.phonePrefix}>
              <Text style={styles.flag}>🇮🇳</Text>
              <Text style={styles.countryCode}>+91</Text>
            </View>
            <View style={styles.phoneDivider} />
            <TextInput
              style={styles.phoneInput}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Enter Mobile number"
              placeholderTextColor={colors.inputPlaceholder}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            onPress={onSendOtp}
            disabled={!canSendOtp || sendingOtp}
            style={({ pressed }) => [
              styles.otpBtn,
              (!canSendOtp || sendingOtp) && styles.otpBtnDisabled,
              pressed && canSendOtp && !sendingOtp && styles.otpBtnPressed,
            ]}
          >
            <Text style={styles.otpBtnText}>
              {sendingOtp ? 'SENDING...' : 'SEND OTP'}
            </Text>
          </Pressable>

          <View style={styles.lineWithLabel}>
            <View style={styles.lineFlex} />
            <Text style={styles.lineLabel}>Or</Text>
            <View style={styles.lineFlex} />
          </View>

          <Pressable
            onPress={onEmailContinue}
            style={({ pressed }) => [
              styles.emailBtn,
              pressed && styles.emailBtnPressed,
            ]}
          >
            <View style={styles.emailIconSlot}>
              <MaterialCommunityIcons
                name="email-outline"
                size={fp(22)}
                color={colors.white}
              />
            </View>
            <Text style={styles.emailBtnText}>Continue with Email Address</Text>
            <View style={styles.emailIconSlot} />
          </Pressable>

          <Text style={styles.legal}>
            By signing up, you agree to our{' '}
            <Text style={styles.legalLink} onPress={onTerms}>
              Terms of Use
            </Text>{' '}
            and{' '}
            <Text style={styles.legalLink} onPress={onPrivacy}>
              Privacy Policy
            </Text>
          </Text>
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
    width: wp(220),
    height: hp(200),
    maxHeight: hp(220),
    // opacity: 0.1,
  },
  loginTitle: {
    marginTop: hp(8),
    fontFamily: fonts.onboardingSerif,
    fontSize: fp(32),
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
    paddingTop: hp(28),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(-2) },
    shadowOpacity: 0.12,
    shadowRadius: wp(8),
    elevation: 8,
  },
  hiWelcome: {
    fontFamily: fonts.bold,
    fontSize: fp(24),
    color: colors.white,
  },
  submitHint: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.white,
    opacity: 0.95,
  },
  lineWithLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(20),
    marginBottom: hp(16),
  },
  lineFlex: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.overlayWhite55,
  },
  lineLabel: {
    marginHorizontal: wp(12),
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.white,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(10),
    paddingHorizontal: wp(12),
    paddingVertical: hp(2),
    minHeight: hp(46),
  },
  phonePrefix: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    fontSize: fp(20),
    marginRight: wp(6),
  },
  countryCode: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.textPrimary,
  },
  phoneDivider: {
    width: 1,
    height: hp(24),
    backgroundColor: colors.dividerMuted,
    marginHorizontal: wp(10),
  },
  phoneInput: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
    paddingVertical: hp(7),
  },
  error: {
    marginTop: hp(8),
    color: colors.errorOnDarkPanel,
    fontFamily: fonts.medium,
    fontSize: fp(13),
  },
  otpBtn: {
    marginTop: hp(18),
    backgroundColor: colors.loginOtpYellow,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    alignItems: 'center',
  },
  otpBtnDisabled: {
    opacity: 0.55,
  },
  otpBtnPressed: {
    opacity: 0.9,
  },
  otpBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: colors.black,
    letterSpacing: 1,
  },
  emailBtn: {
    marginTop: hp(4),
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.white,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    paddingHorizontal: wp(8),
    backgroundColor: 'transparent',
  },
  emailBtnPressed: {
    backgroundColor: colors.overlayWhite12,
  },
  emailIconSlot: {
    width: wp(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailBtnText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.white,
    textAlign: 'center',
  },
  legal: {
    marginTop: 'auto',
    paddingTop: hp(20),
    fontFamily: fonts.regular,
    fontSize: fp(11),
    color: colors.white,
    textAlign: 'center',
    lineHeight: fp(17),
    opacity: 0.95,
  },
  legalLink: {
    color: colors.loginTermsHighlight,
    fontFamily: fonts.semiBold,
  },
});

export default LoginMobileScreen;
