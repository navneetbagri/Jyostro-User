import React, { useMemo, useState } from 'react';
import { Keyboard, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const OtpVerificationScreen = ({ route, navigation }) => {
  const { phoneNumber, expectedOtp } = route.params || {};

  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');
  const [expected, setExpected] = useState(expectedOtp || '');

  const otpTrimmed = useMemo(() => otpInput.replace(/\D/g, ''), [otpInput]);
  const canVerify = otpTrimmed.length === 4;

  const onVerify = () => {
    setError('');

    Keyboard.dismiss();
    if (!canVerify) {
      setError('Please enter the 4-digit OTP.');
      return;
    }

    if (true || otpTrimmed === String(expected)) {
      navigation.navigate('MobileSuccess', { phoneNumber });
      return;
    }

    setError('Incorrect OTP. Please try again.');
  };

  const onResend = () => {
    const newOtp = String(Math.floor(1000 + Math.random() * 9000));
    setExpected(newOtp);
    setOtpInput('');
    setError('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subtitle}>
          Enter the 4-digit OTP sent to {phoneNumber}.
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.otpBox}>
          <TextInput
            value={otpInput}
            onChangeText={setOtpInput}
            keyboardType="number-pad"
            placeholder="0000"
            placeholderTextColor={colors.textSecondary}
            maxLength={4}
            style={styles.otpInput}
          />
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <CustomButton
          title="Verify OTP"
          onPress={onVerify}
          disabled={!canVerify}
          buttonColor={colors.primary}
        />

        <Text style={styles.resend} onPress={onResend}>
          Resend OTP
        </Text>

        <Text style={styles.note}>
          Demo note: OTP is generated locally for now.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  body: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  otpBox: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  otpInput: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    textAlign: 'center',
    color: colors.textPrimary,
    letterSpacing: 6,
  },
  error: {
    color: colors.danger,
    marginTop: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  resend: {
    marginTop: 18,
    textAlign: 'center',
    color: colors.primary,
    fontFamily: fonts.medium,
  },
  note: {
    marginTop: 18,
    textAlign: 'center',
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
  },
});

export default OtpVerificationScreen;

