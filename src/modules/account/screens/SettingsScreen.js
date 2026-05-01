import React, { useCallback } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useDispatch } from 'react-redux';

import CustomButton from '../../../components/CustomButton';
import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import { clearAuthSession } from '../../auth/authStorage';
import { logout } from '../../../redux/slices/authSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const SETTINGS_ROWS = [
  {
    key: 'policies',
    label: 'Policies & Documents',
    icon: 'file-document-outline',
  },
  { key: 'faq', label: 'FAQ', icon: 'help-circle-outline' },
  {
    key: 'support',
    label: 'Support & Help',
    icon: 'information-outline',
  },
  { key: 'address', label: 'My Address', icon: 'map-marker-outline' },
  { key: 'privacy', label: 'Account Privacy', icon: 'lock-outline' },
];

const SettingsScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  const onRowPress = useCallback(
    row => {
      if (row.key === 'policies') {
        navigation.navigate(SCREEN_NAMES.policiesDocuments);
        return;
      }
      if (row.key === 'faq') {
        navigation.navigate(SCREEN_NAMES.faq);
        return;
      }
      if (row.key === 'support') {
        navigation.navigate(SCREEN_NAMES.support);
        return;
      }
      if (row.key === 'address') {
        navigation.navigate(SCREEN_NAMES.myAddresses);
        return;
      }
      if (row.key === 'privacy') {
        navigation.navigate(SCREEN_NAMES.accountPrivacyFlow);
        return;
      }
      Alert.alert(row.label, 'This section will be available soon.');
    },
    [navigation]
  );

  const performLogout = useCallback(async () => {
    try {
      await clearAuthSession();
    } catch {
      // Still clear Redux so UI leaves the app stack
    }
    dispatch(logout());
  }, [dispatch]);

  const onLogoutPress = useCallback(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            performLogout();
          },
        },
      ],
      { cancelable: true }
    );
  }, [performLogout]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Settings"
        onMenuPress={openMenu}
        backgroundColor={colors.settingsScreenBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {SETTINGS_ROWS.map(row => (
          <Pressable
            key={row.key}
            onPress={() => onRowPress(row)}
            style={({ pressed }) => [
              styles.rowCard,
              pressed && styles.rowCardPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={row.label}
          >
            <MaterialCommunityIcons
              name={row.icon}
              size={fp(22)}
              color={colors.shopAccent}
              style={styles.rowIcon}
            />
            <Text style={styles.rowLabel}>{row.label}</Text>
          </Pressable>
        ))}

        <CustomButton
          title="Logout"
          onPress={onLogoutPress}
          buttonColor={colors.shopAccent}
          style={styles.logoutBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.settingsScreenBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(12),
    paddingBottom: hp(32),
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(14),
    paddingVertical: hp(16),
    paddingHorizontal: wp(14),
    marginBottom: hp(12),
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
  rowCardPressed: {
    opacity: 0.92,
  },
  rowIcon: {
    marginRight: wp(14),
  },
  rowLabel: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
  },
  logoutBtn: {
    marginTop: hp(28),
    paddingVertical: hp(14),
    borderRadius: wp(12),
  },
});

export default SettingsScreen;
