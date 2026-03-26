import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../../components/CustomButton';
import CustomTextInput from '../../../components/CustomTextInput';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const LoginMobileScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const trimmedPhone = useMemo(() => phoneNumber.replace(/\D/g, ''), [phoneNumber]);
  const canSendOtp = trimmedPhone.length >= 10;

  const onSendOtp = () => {
    setError('');
    if (!canSendOtp) {
      setError('Please enter a valid mobile number.');
      return;
    }

    // Demo OTP generator (replace with real API call later).
    const otpCode = String(Math.floor(1000 + Math.random() * 9000));
    navigation.navigate('OtpVerification', {
      phoneNumber: trimmedPhone,
      expectedOtp: otpCode,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>Hi Welcome!</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number to continue.
        </Text>
      </View>

      <View style={styles.form}>
        <CustomTextInput
          label="Mobile Number"
          value={phoneNumber}
          onChangeText={text => setPhoneNumber(text)}
          placeholder="Enter mobile number"
          keyboardType="phone-pad"
          maxLength={10}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <CustomButton
          title="Send OTP"
          onPress={onSendOtp}
          disabled={!canSendOtp}
          buttonColor={colors.primary}
        />

        <Text style={styles.helper}>
          We will send a 4-digit OTP on your mobile.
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
    marginBottom: 26,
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
  form: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  error: {
    color: colors.danger,
    marginBottom: 12,
    fontFamily: fonts.medium,
  },
  helper: {
    marginTop: 14,
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
});

export default LoginMobileScreen;

