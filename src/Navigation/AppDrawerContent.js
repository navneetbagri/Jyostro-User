import React, { memo, useCallback } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import { SCREEN_NAMES } from '../constants';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { bookingTheme } from '../theme/bookingTheme';
import { hp, wp, fp } from '../Utils/responsive';
import { clearAuthSession } from '../modules/auth/authStorage';
import { logout } from '../redux/slices/authSlice';

const DRAWER_ORANGE = colors.primary;
const ICON_SIZE = fp(24);

const MENU_ITEMS = [
  {
    key: 'home',
    label: 'Home',
    icon: 'home',
    onNavigate: nav => {
      nav.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.home });
    },
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: 'account-circle',
    onNavigate: nav => {
      nav.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
    },
  },
  {
    key: 'history',
    label: 'Booking History',
    icon: 'history',
    onNavigate: nav => {
      nav.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.history });
    },
  },
  {
    key: 'settings',
    label: 'Setting',
    icon: 'cog',
    onNavigate: nav => {
      nav.navigate(SCREEN_NAMES.settings);
    },
  },
  {
    key: 'wallet',
    label: 'Wallet',
    icon: 'wallet',
    onNavigate: nav => {
      nav.navigate(SCREEN_NAMES.wallet);
    },
  },
];

const AppDrawerContent = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const closeDrawer = useCallback(() => {
    navigation.closeDrawer();
  }, [navigation]);

  const onItemPress = useCallback(
    item => {
      navigation.closeDrawer();
      item.onNavigate(navigation);
    },
    [navigation],
  );

  const performLogout = useCallback(async () => {
    navigation.closeDrawer();
    try {
      await clearAuthSession();
    } catch {
      // Still clear Redux so UI leaves the app stack
    }
    dispatch(logout());
  }, [dispatch, navigation]);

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
      { cancelable: true },
    );
  }, [performLogout]);

  return (
    <View style={[styles.container, { paddingTop: insets.top + hp(8) }]}>
      <Pressable
        onPress={closeDrawer}
        style={styles.closeBtn}
        accessibilityRole="button"
        accessibilityLabel="Close menu"
      >
        <Text style={styles.closeIcon}>×</Text>
      </Pressable>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + hp(24) },
        ]}
      >
        {MENU_ITEMS.map(item => (
          <DrawerMenuRow
            key={item.key}
            label={item.label}
            icon={item.icon}
            onPress={() => onItemPress(item)}
          />
        ))}

        <View style={styles.logoutDivider} />

        <DrawerMenuRow
          label="Logout"
          icon="logout"
          onPress={onLogoutPress}
        />
      </ScrollView>
    </View>
  );
};

const DrawerMenuRow = memo(({ label, icon, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    accessibilityRole="button"
    accessibilityLabel={label}
  >
    <MaterialCommunityIcons
      name={icon}
      size={ICON_SIZE}
      color={DRAWER_ORANGE}
    />
    <Text style={styles.rowLabel}>{label}</Text>
  </Pressable>
));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F0E4',
    paddingHorizontal: wp(16),
  },
  closeBtn: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(12),
    backgroundColor: DRAWER_ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(24),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.12,
    shadowRadius: wp(3),
    elevation: 3,
  },
  closeIcon: {
    color: colors.white,
    fontSize: fp(28),
    lineHeight: fp(30),
    fontFamily: fonts.bold,
    marginTop: hp(-2),
  },
  scroll: {
    paddingTop: hp(4),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(14),
    paddingHorizontal: wp(4),
    borderRadius: wp(10),
  },
  rowPressed: {
    backgroundColor: 'rgba(245, 128, 71, 0.08)',
  },
  rowLabel: {
    marginLeft: wp(16),
    fontFamily: fonts.semiBold,
    fontSize: fp(16),
    color: bookingTheme.navy,
  },
  logoutDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: bookingTheme.borderLight,
    marginVertical: hp(12),
    marginHorizontal: wp(4),
  },
});

export default AppDrawerContent;
