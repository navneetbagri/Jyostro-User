import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const NOTE_COPY =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const DeleteAccountConfirmScreen = ({ navigation, route }) => {
  const reasonTitle =
    route.params?.reasonTitle || "I don't want to use anymore";
  const [feedback, setFeedback] = useState('');

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onDeleteAccount = useCallback(() => {
    Alert.alert(
      'Delete account',
      'Are you sure you want to permanently delete your account? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Request received',
              'Your account deletion request has been submitted.',
              [
                {
                  text: 'OK',
                  onPress: () => navigation.navigate(SCREEN_NAMES.settings),
                },
              ]
            );
          },
        },
      ]
    );
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Delete Account"
        onBackPress={goBack}
        backgroundColor={colors.deleteAccountConfirmBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.reasonTitle}>{reasonTitle}</Text>
        <Text style={styles.prompt}>
          Do you have any feedback for us? we would love to hear from you!
        </Text>
        <TextInput
          value={feedback}
          onChangeText={setFeedback}
          placeholder="Please share your feedback (optional)"
          placeholderTextColor={colors.textSecondary}
          multiline
          style={styles.input}
          textAlignVertical="top"
        />
        <CustomButton
          title="Delete my account"
          onPress={onDeleteAccount}
          buttonColor={colors.shopAccent}
          style={styles.deleteBtn}
        />
        <Text style={styles.note}>
          <Text style={styles.noteBold}>Note: </Text>
          {NOTE_COPY}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.deleteAccountConfirmBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(12),
    paddingBottom: hp(28),
  },
  reasonTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: colors.black,
    lineHeight: fp(24),
    marginBottom: hp(12),
  },
  prompt: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    lineHeight: fp(21),
    color: colors.textSecondary,
    marginBottom: hp(14),
  },
  input: {
    minHeight: hp(120),
    borderWidth: 1,
    borderColor: colors.profileInputBorder,
    borderRadius: wp(10),
    backgroundColor: colors.white,
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
    marginBottom: hp(20),
  },
  deleteBtn: {
    paddingVertical: hp(14),
    borderRadius: wp(12),
    marginBottom: hp(20),
  },
  note: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    lineHeight: fp(19),
    color: colors.black,
  },
  noteBold: {
    fontFamily: fonts.bold,
  },
});

export default DeleteAccountConfirmScreen;
