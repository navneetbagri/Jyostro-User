import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';

const SOLID_BG = colors.background;

/**
 * @param {'default' | 'heroText'} [props.variant]
 *   heroText — full-width headline only (screens 2–3); no illustration slot.
 */
const OnboardingLayout = ({
  title,
  description,
  buttonText = 'Continue',
  onPress,
  showSkip = false,
  onSkip,
  useSplashBackground = false,
  centerImage,
  variant = 'default',
  buttonColor = colors.onboardingContinue,
}) => {
  const isHeroText = variant === 'heroText';

  const body = (
    <>
      {showSkip ? (
        <Pressable
          onPress={onSkip}
          hitSlop={12}
          style={styles.skipTop}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
        >
          <Text
            style={[
              styles.skipTopText,
              useSplashBackground && styles.skipOnSplash,
            ]}
          >
            Skip
          </Text>
        </Pressable>
      ) : null}

      {isHeroText ? (
        <View style={styles.heroCenter}>
          <Text style={styles.heroTitle}>{title}</Text>
        </View>
      ) : (
        <>
          <View style={styles.illustrationWrap}>
            {centerImage ? (
              <Image
                source={centerImage}
                style={styles.centerImage}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.illustrationPlaceholder} />
            )}
            {/* <View style={styles.heroCenter}> */}
          <Text style={styles.heroTitle}>{title}</Text>
        {/* </View> */}
          </View>

          <View style={styles.content}>
            {description ? (
              <Text
                style={[
                  styles.description,
                  useSplashBackground && styles.descriptionOnSplash,
                ]}
              >
                {description}
              </Text>
            ) : null}
          </View>
        </>
      )}

      <View style={styles.bottom}>
        <CustomButton
          title={buttonText}
          onPress={onPress}
          buttonColor={buttonColor}
          compact
        />
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {useSplashBackground ? (
        <ImageBackground
          source={Assets.splashBackground}
          style={styles.bgFill}
          imageStyle={styles.bgImage}
          resizeMode="cover"
        >
          <View style={styles.inner}>{body}</View>
        </ImageBackground>
      ) : (
        <View style={[styles.bgFill, styles.solidBg]}>
          <View style={styles.inner}>{body}</View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: SOLID_BG,
  },
  bgFill: {
    flex: 1,
  },
  bgImage: {
    opacity: 1,
  },
  solidBg: {
    backgroundColor: SOLID_BG,
  },
  inner: {
    flex: 1,
    paddingHorizontal: wp(18),
    paddingVertical: hp(10),
  },
  skipTop: {
    alignSelf: 'flex-end',
    marginBottom: hp(8),
    paddingVertical: hp(4),
    paddingHorizontal: wp(8),
  },
  skipTopText: {
    fontSize: fp(14),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  skipOnSplash: {
    color: colors.skipOnPattern,
    fontFamily: fonts.semiBold,
  },
  heroCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(12),
  },
  heroTitle: {
    fontFamily: fonts.onboardingSerif,
    fontSize: fp(30),
    fontWeight: '700',
    textAlign: 'center',
    color: colors.loginHeroTitle,
    lineHeight: fp(40),
    letterSpacing: fp(-0.3),
  },
  illustrationWrap: {
    flex: 1,
    minHeight: hp(220),
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerImage: {
    width: '92%',
    maxWidth: wp(320),
    height: hp(280),
  },
  illustrationPlaceholder: {
    width: '100%',
    height: hp(260),
    borderRadius: wp(24),
    backgroundColor: colors.onboardingIllustrationPlaceholder,
    marginTop: hp(8),
  },
  content: {
    marginTop: hp(8),
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  title: {
    fontSize: fp(26),
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  titleOnSplash: {
    color: colors.onboardingTitleOnSplash,
    fontFamily: fonts.bold,
  },
  description: {
    marginTop: hp(12),
    fontSize: fp(14),
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.textSecondary,
    lineHeight: fp(20),
  },
  descriptionOnSplash: {
    color: colors.onboardingDescriptionOnSplash,
  },
  bottom: {
    marginTop: 'auto',
    paddingBottom: hp(16),
    paddingTop: hp(8),
  },
});

export default OnboardingLayout;
