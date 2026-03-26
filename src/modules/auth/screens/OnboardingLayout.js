import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const ORANGE = '#F28C3A';

const OnboardingLayout = ({
  title,
  description,
  buttonText = 'Continue',
  onPress,
  showSkip = false,
  onSkip,
}) => (
  <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
    <View style={styles.illustration} />

    <View style={styles.content}>
      <Text style={styles.title}>{title}</Text>
      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>

    <View style={styles.bottom}>
      {showSkip ? (
        <Text style={styles.skip} onPress={onSkip}>
          Skip
        </Text>
      ) : null}
      <CustomButton
        title={buttonText}
        onPress={onPress}
        buttonColor={ORANGE}
      />
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  illustration: {
    height: 260,
    borderRadius: 24,
    backgroundColor: '#FFE0CC',
    marginTop: 18,
  },
  content: {
    marginTop: 26,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  description: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.textSecondary,
    lineHeight: 20,
  },
  bottom: {
    marginTop: 'auto',
    paddingBottom: 16,
  },
  skip: {
    textAlign: 'center',
    marginBottom: 12,
    color: colors.textSecondary,
    fontSize: 14,
    fontFamily: fonts.medium,
  },
});

export default OnboardingLayout;

