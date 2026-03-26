import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { verifyMobile } from '../../../redux/slices/authSlice';
import { markMobileVerifiedForUser } from '../authStorage';

const MobileSuccessScreen = ({ route }) => {
  const { phoneNumber } = route.params || {};
  const dispatch = useDispatch();

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const onContinue = async () => {
    if (saving) return;
    setError('');
    setSaving(true);

    try {
      await markMobileVerifiedForUser(phoneNumber);
      dispatch(verifyMobile({ phoneNumber }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to complete verification.');
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.card}>
        <View style={styles.checkWrap}>
          <Text style={styles.check}>✓</Text>
        </View>

        <Text style={styles.title}>Mobile success</Text>
        <Text style={styles.subtitle}>
          Mobile verification has successfully done.
        </Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.bottom}>
          <CustomButton
            title={saving ? 'Please wait...' : 'Continue'}
            onPress={onContinue}
            disabled={saving}
            buttonColor={colors.primary}
          />
          <Text style={styles.note}>Phone: {phoneNumber || '-'}</Text>
        </View>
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
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 22,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'flex-start',
  },
  checkWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#C8E6C9',
    alignSelf: 'center',
    marginTop: 12,
  },
  check: {
    color: '#2E7D32',
    fontSize: 34,
    fontFamily: fonts.semiBold,
  },
  title: {
    marginTop: 18,
    fontSize: 22,
    textAlign: 'center',
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  error: {
    marginTop: 14,
    textAlign: 'center',
    color: colors.danger,
    fontFamily: fonts.medium,
  },
  bottom: {
    marginTop: 'auto',
    paddingBottom: 10,
  },
  note: {
    marginTop: 10,
    textAlign: 'center',
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
});

export default MobileSuccessScreen;

