import React, { useCallback } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { ACCOUNT_PRIVACY_SCREENS } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const LOREM = 'Lorem Ipsum is simply dummy text';

const DELETE_REASONS = [
  { id: '1', label: "I don't want to use anymore" },
  { id: '2', label: LOREM },
  { id: '3', label: LOREM },
  { id: '4', label: LOREM },
  { id: '5', label: LOREM },
  { id: '6', label: LOREM },
];

const DeleteAccountReasonsScreen = ({ navigation }) => {
  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onPickReason = useCallback(
    reason => {
      navigation.navigate(ACCOUNT_PRIVACY_SCREENS.confirm, {
        reasonTitle: reason.label,
      });
    },
    [navigation]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Delete Account"
        onBackPress={goBack}
        backgroundColor={colors.accountPrivacyBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Delete my account</Text>
        <Text style={styles.subheading}>
          Why would you like to delete your account
        </Text>
        {DELETE_REASONS.map(reason => (
          <Pressable
            key={reason.id}
            onPress={() => onPickReason(reason)}
            style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={reason.label}
          >
            <Text style={styles.optionText}>{reason.label}</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={fp(22)}
              color={colors.black}
            />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.accountPrivacyBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(12),
    paddingBottom: hp(28),
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: colors.black,
    marginBottom: hp(6),
  },
  subheading: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textSecondary,
    marginBottom: hp(18),
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(12),
    paddingVertical: hp(16),
    paddingHorizontal: wp(14),
    marginBottom: hp(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.profileInputBorder,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(1) },
        shadowOpacity: 0.06,
        shadowRadius: wp(3),
      },
      android: { elevation: 2 },
    }),
  },
  optionText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
    paddingRight: wp(8),
  },
  pressed: {
    opacity: 0.92,
  },
});

export default DeleteAccountReasonsScreen;
