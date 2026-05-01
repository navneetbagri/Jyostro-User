import React, { useCallback } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { ACCOUNT_PRIVACY_SCREENS, SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const INTRO_COPY =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

const AccountPrivacyScreen = ({ navigation }) => {
  const goBack = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.settings);
  }, [navigation]);

  const goRequestDelete = useCallback(() => {
    navigation.navigate(ACCOUNT_PRIVACY_SCREENS.reasons);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Account Privacy"
        onBackPress={goBack}
        backgroundColor={colors.accountPrivacyBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.body}>{INTRO_COPY}</Text>
        <Pressable
          onPress={goRequestDelete}
          style={({ pressed }) => [styles.rowCard, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Request to delete account"
        >
          <MaterialCommunityIcons
            name="trash-can-outline"
            size={fp(22)}
            color={colors.shopAccent}
            style={styles.rowIcon}
          />
          <Text style={styles.rowTitle}>Request to delete account</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={fp(22)}
            color={colors.black}
          />
        </Pressable>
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
  body: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    lineHeight: fp(22),
    color: colors.textSecondary,
    marginBottom: hp(20),
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(12),
    paddingVertical: hp(16),
    paddingHorizontal: wp(14),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(2) },
        shadowOpacity: 0.08,
        shadowRadius: wp(5),
      },
      android: { elevation: 3 },
    }),
  },
  rowIcon: {
    marginRight: wp(14),
  },
  rowTitle: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
    paddingRight: wp(8),
  },
  pressed: {
    opacity: 0.92,
  },
});

export default AccountPrivacyScreen;
