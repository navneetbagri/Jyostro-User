import React from 'react';
import { Image, useWindowDimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import HomeScreen from '../modules/home/screens/HomeScreen';
import ShopScreen from '../modules/shop/screens/ShopScreen';
import ShopItemDetailScreen from '../modules/shop/screens/ShopItemDetailScreen';
import ShopCartScreen from '../modules/shop/screens/ShopCartScreen';
import PoojaScreen from '../modules/pooja/screens/PoojaScreen';
import ServiceDetailsScreen from '../modules/pooja/screens/ServiceDetailsScreen';
import SelectAddressScreen from '../modules/pooja/screens/SelectAddressScreen';
import AddAddressScreen from '../modules/pooja/screens/AddAddressScreen';
import AnusandhanLocationScreen from '../modules/pooja/screens/AnusandhanLocationScreen';
import OnlinePoojaServiceScreen from '../modules/pooja/screens/OnlinePoojaServiceScreen';
import ScheduleBookingScreen from '../modules/pooja/screens/ScheduleBookingScreen';
import PoojaKitSelectionScreen from '../modules/pooja/screens/PoojaKitSelectionScreen';
import CustomizeKitScreen from '../modules/pooja/screens/CustomizeKitScreen';
import BookingPaymentScreen from '../modules/pooja/screens/BookingPaymentScreen';
import BookingConfirmedScreen from '../modules/pooja/screens/BookingConfirmedScreen';
import HistoryScreen from '../modules/account/screens/HistoryScreen';
import BookingDetailScreen from '../modules/account/screens/BookingDetailScreen';
import PanditListScreen from '../modules/pandit/screens/PanditListScreen';
import PanditDetailScreen from '../modules/pandit/screens/PanditDetailScreen';
import NotificationsScreen from '../modules/account/screens/NotificationsScreen';
import ProfileScreen from '../modules/account/screens/ProfileScreen';
import SettingsScreen from '../modules/account/screens/SettingsScreen';
import FaqScreen from '../modules/account/screens/FaqScreen';
import SupportScreen from '../modules/account/screens/SupportScreen';
import AddressListScreen from '../modules/account/screens/AddressListScreen';
import PoliciesDocumentsScreen from '../modules/account/screens/PoliciesDocumentsScreen';
import AccountPrivacyScreen from '../modules/account/screens/AccountPrivacyScreen';
import DeleteAccountReasonsScreen from '../modules/account/screens/DeleteAccountReasonsScreen';
import DeleteAccountConfirmScreen from '../modules/account/screens/DeleteAccountConfirmScreen';
import WalletScreen from '../modules/account/screens/WalletScreen';
import { ACCOUNT_PRIVACY_SCREENS, SCREEN_NAMES } from '../constants';
import colors from '../theme/colors';
import { wp, hp, fp } from '../Utils/responsive';
import AppDrawerContent from './AppDrawerContent';
import Assets from '../Utils/Assets';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const tabIconProps = ({ focused, color, iconName, imageName }) => {
  if (imageName) {
    return (
      <Image
        source={imageName}
        style={{
          tintColor: focused ? '#3E2723' : color,
          width: fp(20),
          height: fp(20),
        }}
      />
    );
  }
  return (
    <MaterialCommunityIcons
      name={iconName}
      size={fp(20)}
      color={focused ? '#3E2723' : color}
    />
  );
};

const tabIconHome = props => tabIconProps({ ...props, iconName: 'home' });
const tabIconShop = props => tabIconProps({ ...props, iconName: 'shopping' });
const tabIconPooja = props =>
  tabIconProps({ ...props, imageName: Assets.poojaIcon });
const tabIconHistory = props => tabIconProps({ ...props, iconName: 'history' });
const tabIconProfile = props =>
  tabIconProps({ ...props, iconName: 'account-circle' });

const ShopStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ShopMain" component={ShopScreen} />
    <Stack.Screen
      name={SCREEN_NAMES.shopItemDetail}
      component={ShopItemDetailScreen}
    />
    <Stack.Screen name={SCREEN_NAMES.shopCart} component={ShopCartScreen} />
  </Stack.Navigator>
);

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name={SCREEN_NAMES.panditList} component={PanditListScreen} />
    <Stack.Screen
      name={SCREEN_NAMES.panditDetail}
      component={PanditDetailScreen}
    />
  </Stack.Navigator>
);

const HistoryStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HistoryList" component={HistoryScreen} />
    <Stack.Screen
      name={SCREEN_NAMES.bookingDetail}
      component={BookingDetailScreen}
    />
  </Stack.Navigator>
);

const AccountPrivacyStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen
      name={ACCOUNT_PRIVACY_SCREENS.main}
      component={AccountPrivacyScreen}
    />
    <Stack.Screen
      name={ACCOUNT_PRIVACY_SCREENS.reasons}
      component={DeleteAccountReasonsScreen}
    />
    <Stack.Screen
      name={ACCOUNT_PRIVACY_SCREENS.confirm}
      component={DeleteAccountConfirmScreen}
    />
  </Stack.Navigator>
);

const PoojaStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="PoojaList" component={PoojaScreen} />
    <Stack.Screen
      name={SCREEN_NAMES.serviceDetail}
      component={ServiceDetailsScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.selectAddress}
      component={SelectAddressScreen}
    />
    <Stack.Screen name={SCREEN_NAMES.addAddress} component={AddAddressScreen} />
    <Stack.Screen
      name={SCREEN_NAMES.anusandhanLocation}
      component={AnusandhanLocationScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.onlinePoojaService}
      component={OnlinePoojaServiceScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.scheduleBooking}
      component={ScheduleBookingScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.poojaKitSelection}
      component={PoojaKitSelectionScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.customizeKit}
      component={CustomizeKitScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.bookingPayment}
      component={BookingPaymentScreen}
    />
    <Stack.Screen
      name={SCREEN_NAMES.bookingConfirmed}
      component={BookingConfirmedScreen}
    />
  </Stack.Navigator>
);

const BottomTabs = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, hp(8));

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.primary,
          borderTopLeftRadius: wp(20),
          borderTopRightRadius: wp(20),
          height: hp(64) + bottomInset,
          paddingTop: hp(8),
          paddingBottom: bottomInset,
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: hp(-3) },
          shadowOpacity: 0.1,
          shadowRadius: wp(6),
        },
        tabBarActiveTintColor: '#3E2723',
        tabBarInactiveTintColor: 'rgba(62,39,35,0.55)',
        tabBarLabelStyle: {
          fontSize: fp(11),
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name={SCREEN_NAMES.home}
        component={HomeStack}
        options={{
          tabBarIcon: tabIconHome,
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES.shop}
        component={ShopStack}
        options={{
          tabBarIcon: tabIconShop,
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES.pooja}
        component={PoojaStack}
        options={{
          tabBarIcon: tabIconPooja,
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES.history}
        component={HistoryStack}
        options={{
          tabBarIcon: tabIconHistory,
        }}
      />
      <Tab.Screen
        name={SCREEN_NAMES.profile}
        component={ProfileScreen}
        options={{
          tabBarIcon: tabIconProfile,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const { width } = useWindowDimensions();
  const drawerWidth = Math.round(Math.min(width * 0.62, wp(320)));

  return (
    <Drawer.Navigator
      drawerContent={AppDrawerContent}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.35)',
        drawerStyle: {
          width: drawerWidth,
          backgroundColor: '#F7F0E4',
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
          shadowColor: '#000',
          shadowOffset: { width: wp(3), height: 0 },
          shadowOpacity: 0.18,
          shadowRadius: wp(6),
          elevation: 12,
        },
        sceneContainerStyle: {
          backgroundColor: colors.primaryLight,
        },
      }}
    >
      <Drawer.Screen
        name={SCREEN_NAMES.tabs}
        component={BottomTabs}
        options={{
          title: '',
        }}
      />
      <Drawer.Screen name={SCREEN_NAMES.settings} component={SettingsScreen} />
      <Drawer.Screen
        name={SCREEN_NAMES.policiesDocuments}
        component={PoliciesDocumentsScreen}
      />
      <Drawer.Screen name={SCREEN_NAMES.faq} component={FaqScreen} />
      <Drawer.Screen name={SCREEN_NAMES.support} component={SupportScreen} />
      <Drawer.Screen
        name={SCREEN_NAMES.myAddresses}
        component={AddressListScreen}
      />
      <Drawer.Screen
        name={SCREEN_NAMES.accountPrivacyFlow}
        component={AccountPrivacyStack}
      />
      <Drawer.Screen
        name={SCREEN_NAMES.notifications}
        component={NotificationsScreen}
      />
      <Drawer.Screen name={SCREEN_NAMES.wallet} component={WalletScreen} />
    </Drawer.Navigator>
  );
};

export default AppNavigator;
