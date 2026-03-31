import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import HomeScreen from '../modules/home/screens/HomeScreen';
import ShopScreen from '../modules/shop/screens/ShopScreen';
import PoojaScreen from '../modules/pooja/screens/PoojaScreen';
import ServiceDetailsScreen from '../modules/pooja/screens/ServiceDetailsScreen';
import SelectAddressScreen from '../modules/pooja/screens/SelectAddressScreen';
import AnusandhanLocationScreen from '../modules/pooja/screens/AnusandhanLocationScreen';
import OnlinePoojaServiceScreen from '../modules/pooja/screens/OnlinePoojaServiceScreen';
import ScheduleBookingScreen from '../modules/pooja/screens/ScheduleBookingScreen';
import PoojaKitSelectionScreen from '../modules/pooja/screens/PoojaKitSelectionScreen';
import CustomizeKitScreen from '../modules/pooja/screens/CustomizeKitScreen';
import HistoryScreen from '../modules/account/screens/HistoryScreen';
import PanditListScreen from '../modules/pandit/screens/PanditListScreen';
import PanditDetailScreen from '../modules/pandit/screens/PanditDetailScreen';
import NotificationsScreen from '../modules/account/screens/NotificationsScreen';
import ProfileScreen from '../modules/account/screens/ProfileScreen';
import SettingsScreen from '../modules/account/screens/SettingsScreen';
import { SCREEN_NAMES } from '../constants';
import colors from '../theme/colors';
import { wp, hp, fp } from '../Utils/responsive';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const tabIconProps = ({
  focused,
  color,
  iconName,
}) => (
  <MaterialCommunityIcons
    name={iconName}
    size={fp(20)}
    color={focused ? '#3E2723' : color}
  />
);

const tabIconHome = props =>
  tabIconProps({ ...props, iconName: 'home' });
const tabIconShop = props =>
  tabIconProps({ ...props, iconName: 'shopping' });
const tabIconPooja = props =>
  tabIconProps({ ...props, iconName: 'pray' });
const tabIconHistory = props =>
  tabIconProps({ ...props, iconName: 'history' });
const tabIconProfile = props =>
  tabIconProps({ ...props, iconName: 'account-circle' });

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name={SCREEN_NAMES.panditList} component={PanditListScreen} />
    <Stack.Screen name={SCREEN_NAMES.panditDetail} component={PanditDetailScreen} />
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
        component={ShopScreen}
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
        component={HistoryScreen}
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

const AppNavigator = () => (
  <Drawer.Navigator screenOptions={{ headerShown: false }}>
    <Drawer.Screen
      name={SCREEN_NAMES.tabs}
      component={BottomTabs}
      options={{
        title: '',
      }}
    />
    <Drawer.Screen name={SCREEN_NAMES.settings} component={SettingsScreen} />
    <Drawer.Screen
      name={SCREEN_NAMES.notifications}
      component={NotificationsScreen}
    />
  </Drawer.Navigator>
);

export default AppNavigator;

